import { cssConfig, htmlConfig, jsonConfig, markdownConfig, typescriptConfig, ymlConfig } from '@akysil/standards/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['dist/', 'package-lock.json', 'CHANGELOG.md', 'fixtures/compiler/*.ts']),
    typescriptConfig,
    cssConfig,
    htmlConfig,
    jsonConfig,
    markdownConfig,
    ymlConfig,
    { files: ['.github/workflows/*.yml'], rules: { 'yml/no-empty-mapping-value': 'off' } },
    { files: ['fixtures/vitest/{isolation.test,local,setup.test}.ts', 'setup.test.ts'], rules: { 'no-console': 'off' } },
]);
