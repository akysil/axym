import { eslintConfig } from '@akysil/standards/eslint';

export default eslintConfig({
    ignores: ['CHANGELOG.md', 'fixtures/compiler/*.ts', 'fixtures/eslint/example.*'],
    overrides: [
        { files: ['.github/workflows/*.yml'], rules: { 'yml/no-empty-mapping-value': 'off' } },
        { files: ['fixtures/vitest/{isolation.test,local,report,setup.test}.ts', 'setup.test.ts'], rules: { 'no-console': 'off' } },
    ],
});
