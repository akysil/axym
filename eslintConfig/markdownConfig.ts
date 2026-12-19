import markdown from '@eslint/markdown';
import { defineConfig } from 'eslint/config';

import { formatting } from './formatting.js';

export const markdownConfig = defineConfig([
    {
        extends: ['markdown/recommended', formatting],
        files: ['**/*.md'],
        language: 'markdown/gfm',
        plugins: { markdown },
    },
]);
