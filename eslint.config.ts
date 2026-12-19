import { eslintConfig } from '@akysil/standards/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['fixtures/vitest/coverage/', 'CHANGELOG.md', 'fixtures/compiler/*.ts']),
    eslintConfig,
    { files: ['.github/workflows/*.yml'], rules: { 'yml/no-empty-mapping-value': 'off' } },
    { files: ['fixtures/vitest/{isolation.test,local,report,setup.test}.ts', 'setup.test.ts'], rules: { 'no-console': 'off' } },
]);
