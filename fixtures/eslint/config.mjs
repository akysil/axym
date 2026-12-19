import { eslintConfig } from '@akysil/standards/eslint';

export default eslintConfig({ overrides: [{ files: ['*.json'], rules: { 'json/sort-keys': 'off' } }] });
