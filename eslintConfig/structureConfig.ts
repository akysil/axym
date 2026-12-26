import { defineConfig } from 'eslint/config';
import { projectStructurePlugin } from 'eslint-plugin-project-structure';

export const structureConfig = defineConfig([
    {
        files: ['**/*.{ts,tsx,mts,cts}'],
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
                                    format: ['{fileName}', '{FileName}', '{FILE_NAME}'],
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
]);
