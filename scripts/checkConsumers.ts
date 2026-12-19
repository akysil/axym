import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, globSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, sep } from 'node:path';

import manifest from '../package.json' with { type: 'json' };
import lock from '../package-lock.json' with { type: 'json' };

const { version } = manifest;
const archive = `akysil-standards-${version}.tgz`;
const tsc = 'node_modules/typescript/bin/tsc';
const required = ['eslint', 'typescript'] as const;
const optional = ['vitest', '@vitest/coverage-v8'] as const;
const install = ['install', '--save-exact', '--ignore-scripts', '--strict-peer-deps', '--install-strategy=nested', '--no-audit', '--no-fund'];
const cwd = mkdtempSync(join(realpathSync(tmpdir()), 'standards-'));
const env = { ...process.env, NODE_OPTIONS: undefined, NODE_PATH: undefined };
const options = { cwd, env, stdio: 'inherit' } as const;

function versionOf(tool: keyof typeof manifest.devDependencies): string {
    return `${tool}@${lock.packages[`node_modules/${tool}`].version}`;
}

try {
    assert(!cwd.startsWith(realpathSync('.') + sep), 'Consumer must be outside the checkout');
    const fixtures = globSync('{compiler,eslint,thresholds,thresholds/src,vitest}/*.{css,html,json,md,mjs,ts,yaml}', { cwd: 'fixtures' });
    for (const file of [...fixtures, 'consumer.test.ts', 'vitest.config.ts']) {
        const target = join(cwd, file);
        mkdirSync(dirname(target), { recursive: true });
        copyFileSync(join('fixtures', file), target);
    }
    copyFileSync(archive, join(cwd, archive));
    writeFileSync(join(cwd, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
    execFileSync('npm', [...install, `./${archive}`, ...required.map(versionOf)], options);
    for (const tool of optional) assert(!existsSync(join(cwd, 'node_modules', tool)), tool);
    execFileSync(process.execPath, ['../node_modules/eslint/bin/eslint.js', '--config', 'config.mjs', 'tsconfig.json'], { ...options, cwd: join(cwd, 'eslint') });

    execFileSync('npm', [...install, versionOf('@types/node'), ...optional.map(versionOf)], options);
    const tools = JSON.parse(execFileSync('npm', ['explain', '--json', ...required, ...optional], { cwd, encoding: 'utf8', env })) as {
        dependents: { from: { name: string }; type: string }[];
        location: string;
    }[];
    for (const [kind, peers] of Object.entries({ peer: required, peerOptional: optional })) {
        for (const peer of peers) {
            const tool = tools.find(({ location }) => location === `node_modules/${peer}`);
            assert(
                tool?.dependents.some(({ from, type }) => from.name === manifest.name && type === kind),
                peer,
            );
        }
    }

    for (const compiler of ['compiler', 'compiler/override.json', 'thresholds']) execFileSync(process.execPath, [tsc, '-p', compiler], options);
    const flags = ['--strict', '--noEmit', '--skipLibCheck', '--module', 'NodeNext', '--allowJs', '--checkJs'];
    const configs = ['consumer.test.ts', 'eslint/config.mjs', 'vitest.config.ts'];
    execFileSync(process.execPath, [tsc, ...flags, ...configs], options);
    execFileSync(process.execPath, ['node_modules/vitest/vitest.mjs', 'run'], options);
} finally {
    rmSync(cwd, { force: true, recursive: true });
}
