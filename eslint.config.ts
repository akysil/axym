import { eslintConfig, structureConfig } from 'axym/eslint';

// ESLint finds this file by name and loads its default export.
export default eslintConfig({ overrides: [structureConfig] });
