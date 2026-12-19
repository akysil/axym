import type { Linter } from 'eslint';
import prettier from 'eslint-plugin-prettier';

const formattingOptions = { endOfLine: 'auto', printWidth: 175, singleQuote: true, tabWidth: 4, trailingComma: 'all' };

export const formatting: Linter.Config = {
    plugins: { prettier },
    rules: { 'prettier/prettier': ['error', formattingOptions, { usePrettierrc: false }] },
};
