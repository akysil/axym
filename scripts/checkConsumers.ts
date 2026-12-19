import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, globSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, sep } from 'node:path';

import manifest from '../package.json' with { type: 'json' };
import lock from '../package-lock.json' with { type: 'json' };

const { version } = manifest;
const archive = `akysil-standards-${version}.tgz`;
const tsc = 'node_modules/typescript/bin/tsc';
const tools = ['@types/node', '@vitest/coverage-v8', 'eslint', 'typescript', 'vitest'] as const;
const versions = tools.map((tool) => `${tool}@${lock.packages[`node_modules/${tool}`].version}`);
const cwd = mkdtempSync(join(realpathSync(tmpdir()), 'standards-'));
const project = join(cwd, 'fixtures/vitest');
const vitest = [join(cwd, 'node_modules/vitest/vitest.mjs'), 'run'];
const env = { ...process.env, NODE_OPTIONS: undefined, NODE_PATH: undefined };
const options = { cwd, env, stdio: 'inherit' } as const;

try {
    assert(!cwd.startsWith(realpathSync('.') + sep), 'Consumer must be outside the checkout');
    const fixtures = globSync('fixtures/{compiler,vitest}/*.{json,ts}');
    for (const file of [archive, ...fixtures, 'fixtures/exports.ts', 'scripts/checkEslint.ts']) {
        const target = join(cwd, file);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(file, target);
    }
    writeFileSync(join(cwd, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
    execFileSync('npm', ['install', '--ignore-scripts', '--strict-peer-deps', '--install-strategy=nested', '--no-audit', '--no-fund', `./${archive}`, ...versions], options);
    execFileSync(process.execPath, ['fixtures/exports.ts'], options);
    for (const compiler of ['fixtures/compiler', 'fixtures/compiler/override.json']) execFileSync(process.execPath, [tsc, '-p', compiler], options);
    execFileSync(
        process.execPath,
        [tsc, '--strict', '--noEmit', '--skipLibCheck', '--module', 'NodeNext', 'fixtures/exports.ts', 'fixtures/vitest/vitest.config.ts'],
        options,
    );
    execFileSync(process.execPath, ['scripts/checkEslint.ts'], options);
    mkdirSync(join(project, 'src'));
    copyFileSync(join(project, 'report.ts'), join(project, 'src/report.ts'));
    writeFileSync(join(project, 'default.config.ts'), "export { vitestConfig as default } from '@akysil/standards/vitest';");
    writeFileSync(join(project, 'src/example.test.ts'), "import { it } from 'vitest'; it('passes', () => {});");
    const run = { cwd: project, encoding: 'utf8', env } as const;
    const untested = spawnSync(process.execPath, [...vitest, '--config', 'default.config.ts', 'src/example.test.ts'], run);
    assert.equal(untested.status, 1, untested.stderr);
    assert.match(untested.stdout, /report\.ts/);
    assert.match(untested.stdout + untested.stderr, /does not meet global threshold/);

    execFileSync(process.execPath, vitest, { ...options, cwd: project });
    const { status, stderr, stdout } = spawnSync(process.execPath, [...vitest, 'isolation.test.ts'], run);
    assert.equal(status, 1, stderr);
    assert.match(stdout + stderr, /does not meet global threshold/);
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
