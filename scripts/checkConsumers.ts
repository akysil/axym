import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, globSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, sep } from 'node:path';

import manifest from '../package.json' with { type: 'json' };
import lock from '../package-lock.json' with { type: 'json' };

const { version } = manifest;
const archive = `akysil-standards-${version}.tgz`;
const tsc = 'node_modules/typescript/bin/tsc';
const peers = ['@vitest/coverage-v8', 'eslint', 'typescript', 'vitest'] as const;
const versions = (['@types/node', ...peers] as const).map((tool) => `${tool}@${lock.packages[`node_modules/${tool}`].version}`);
const cwd = mkdtempSync(join(realpathSync(tmpdir()), 'standards-'));
const env = { ...process.env, NODE_OPTIONS: undefined, NODE_PATH: undefined };
const options = { cwd, env, stdio: 'inherit' } as const;

try {
    assert(!cwd.startsWith(realpathSync('.') + sep), 'Consumer must be outside the checkout');
    const fixtures = globSync('fixtures/{compiler,eslint,thresholds,thresholds/src,vitest}/*.{css,html,json,md,mjs,ts,yaml}');
    for (const file of [archive, ...fixtures, 'vitest.config.ts']) {
        const target = join(cwd, file);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(file, target);
    }
    copyFileSync('fixtures/consumer.test.ts', join(cwd, 'consumer.test.ts'));
    writeFileSync(join(cwd, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
    execFileSync('npm', ['install', '--ignore-scripts', '--strict-peer-deps', '--install-strategy=nested', '--no-audit', '--no-fund', `./${archive}`, ...versions], options);
    const installed = JSON.parse(readFileSync(join(cwd, 'node_modules/@akysil/standards/package.json'), 'utf8')) as typeof manifest;
    for (const peer of peers) assert(installed.peerDependencies[peer], peer);
    for (const compiler of ['fixtures/compiler', 'fixtures/compiler/override.json']) execFileSync(process.execPath, [tsc, '-p', compiler], options);
    const flags = ['--strict', '--noEmit', '--skipLibCheck', '--module', 'NodeNext', '--allowJs', '--checkJs'];
    const configs = ['consumer.test.ts', 'fixtures/eslint/config.mjs', 'vitest.config.ts', ...globSync('fixtures/thresholds/**/*.ts', { cwd })];
    execFileSync(process.execPath, [tsc, ...flags, ...configs], options);
    execFileSync(process.execPath, ['node_modules/vitest/vitest.mjs', 'run'], options);
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
