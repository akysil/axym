import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import { defineConfig } from 'eslint/config';
import perfectionist from 'eslint-plugin-perfectionist';
import compatible from 'eslint-plugin-prettier/recommended';
import { projectStructurePlugin } from 'eslint-plugin-project-structure';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import tsdoc from 'eslint-plugin-tsdoc';
import tseslint from 'typescript-eslint';

import { formatting } from './formatting.js';

const sortOptions = { ignoreCase: true, order: 'asc', type: 'natural' } as const;
const files = ['**/*.{ts,tsx,mts,cts}'];

export const typescriptConfig = defineConfig([
    {
        extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked, tseslint.configs.stylisticTypeChecked],
        files,
        languageOptions: {
            parserOptions: {
                projectService: true,
            },
        },
        plugins: {
            perfectionist,
            'simple-import-sort': simpleImportSort,
            tsdoc,
        },
        rules: {
            '@typescript-eslint/consistent-type-definitions': 'off',
            '@typescript-eslint/explicit-function-return-type': 'error',
            '@typescript-eslint/explicit-module-boundary-types': 'error',
            '@typescript-eslint/member-ordering': [
                'error',
                {
                    default: {
                        memberTypes: [
                            'private-static-field',
                            'protected-static-field',
                            'public-static-field',
                            'private-instance-field',
                            'protected-instance-field',
                            'public-instance-field',
                            'constructor',
                            'public-instance-method',
                            'protected-instance-method',
                            'private-instance-method',
                            'public-static-method',
                            'protected-static-method',
                            'private-static-method',
                        ],
                        order: 'alphabetically',
                    },
                    interfaces: 'never',
                    typeLiterals: 'never',
                },
            ],
            '@typescript-eslint/no-explicit-any': 'error',
            '@typescript-eslint/no-floating-promises': ['error', { ignoreIIFE: true, ignoreVoid: true }],
            '@typescript-eslint/no-invalid-void-type': 'error',
            '@typescript-eslint/no-shadow': 'error',
            '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', ignoreRestSiblings: true }],
            '@typescript-eslint/prefer-enum-initializers': 'error',
            '@typescript-eslint/prefer-literal-enum-member': 'error',
            '@typescript-eslint/prefer-nullish-coalescing': 'error',
            '@typescript-eslint/prefer-optional-chain': 'error',
            '@typescript-eslint/require-await': 'off',
            '@typescript-eslint/restrict-template-expressions': 'off',
            '@typescript-eslint/switch-exhaustiveness-check': 'error',
            '@typescript-eslint/unified-signatures': 'error',
            complexity: ['error', 15],
            eqeqeq: 'error',
            'func-style': ['error', 'declaration', { overrides: { namedExports: 'declaration' } }],
            'no-alert': 'error',
            'no-console': 'error',
            'no-debugger': 'error',
            'no-multi-assign': 'error',
            'no-shadow': 'off',
            'no-undef-init': 'error',
            'object-shorthand': ['error', 'always'],
            'perfectionist/sort-enums': ['error', sortOptions],
            'perfectionist/sort-interfaces': ['error', sortOptions],
            'perfectionist/sort-intersection-types': ['error', sortOptions],
            'perfectionist/sort-object-types': ['error', sortOptions],
            'perfectionist/sort-objects': ['error', { ignoreCase: false, type: 'alphabetical', useConfigurationIf: { objectType: 'destructured' } }, sortOptions],
            'perfectionist/sort-union-types': ['error', sortOptions],
            'prefer-destructuring': 'error',
            'simple-import-sort/exports': 'error',
            'simple-import-sort/imports': [
                'error',
                {
                    groups: [
                        ['^\\u0000'],
                        ['^node:', '^(child_process|crypto|fs|path|url|util)(/.*|$)'],
                        ['^@?\\w'],
                        ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
                        ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
                    ],
                },
            ],
            'spaced-comment': ['error', 'always', { block: { balanced: true } }],
            'tsdoc/syntax': 'error',
        },
    },
    {
        files,
        ignores: ['**/*.*.*'], // Tools dictate names such as vitest.config.ts
        plugins: { 'project-structure': projectStructurePlugin },
        rules: {
            'project-structure/file-composition': [
                'error',
                {
                    filesRules: [
                        {
                            filePattern: '**',
                            rules: [
                                {
                                    format: ['{fileName}', '{FileName}', '{file_name}', '{FILE_NAME}'],
                                    scope: 'fileExport',
                                    selector: ['arrowFunction', 'class', 'enum', 'function', 'interface', 'type', 'variable', 'variableExpression'],
                                },
                            ],
                        },
                    ],
                },
            ],
        },
    },
    {
        extends: [vitest.configs.recommended],
        files: ['**/*.test.{ts,tsx,mts,cts}'],
        settings: { vitest: { typecheck: true } },
    },
    {
        extends: [compatible, formatting],
        files,
    },
]);
