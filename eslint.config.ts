import { eslintConfig } from '@akysil/standards/eslint';

export default eslintConfig({
    ignores: ['CHANGELOG.md'],
    overrides: [{ files: ['.github/workflows/*.yml'], rules: { 'yml/no-empty-mapping-value': 'off' } }],
});
