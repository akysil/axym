import css from '@eslint/css';
import { defineConfig } from 'eslint/config';

import { formatting } from './formatting.js';

export const cssConfig = defineConfig([
    {
        extends: ['css/recommended', formatting],
        files: ['**/*.css'],
        language: 'css/css',
        plugins: { css },
    },
]);
