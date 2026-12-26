import { existsSync } from 'node:fs';
import { dirname, join, parse, relative, sep } from 'node:path';

import type { Rule } from 'eslint';
import ts from 'typescript';

export const importThroughBarrel: Rule.RuleModule = {
    create(context) {
        const { filename, sourceCode } = context;
        const { program } = sourceCode.parserServices as { program: ts.Program };
        const origin = dirname(filename);

        function check(node: Rule.Node): void {
            if (node.type !== 'Literal' || typeof node.value !== 'string') {
                return;
            }
            const { resolvedModule } = ts.resolveModuleName(node.value, filename, program.getCompilerOptions(), ts.sys);
            if (!resolvedModule || resolvedModule.isExternalLibraryImport) {
                return;
            }
            const { ext, name } = parse(resolvedModule.resolvedFileName);
            if (ext === '.json') {
                return;
            }
            const folders = relative(origin, dirname(resolvedModule.resolvedFileName)).split(sep);
            if (name === 'index' && folders.every((folder) => folder === '' || folder === '..')) {
                context.report({ messageId: 'own', node });
                return;
            }
            const barrel = folders
                .map((_, index) => folders.slice(0, index + 1).join('/'))
                .slice(0, name === 'index' ? -1 : undefined)
                .find((path) => !/(^|\/)(\.\.)?$/.test(path) && existsSync(join(origin, path, 'index.ts')));
            if (barrel) {
                context.report({ data: { path: barrel.startsWith('.') ? barrel : `./${barrel}` }, messageId: 'deep', node });
            }
        }

        return {
            ':matches(ExportAllDeclaration, ExportNamedDeclaration, ImportDeclaration, ImportExpression) > Literal.source': check,
            'TSImportType > Literal.source': check,
        };
    },
    meta: {
        messages: {
            deep: "Import through '{{path}}', which has an index.ts.",
            own: "Import the file directly, not through its own folder's index.ts.",
        },
        schema: [],
        type: 'problem',
    },
};
