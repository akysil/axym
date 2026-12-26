import { parse } from 'node:path';

import type { Rule } from 'eslint';

export const matchFileName: Rule.RuleModule = {
    create(context) {
        const { filename, sourceCode } = context;
        const { name: file } = parse(filename);

        return {
            Program({ body }): void {
                for (const node of body.filter((statement) => statement.type === 'ExportNamedDeclaration')) {
                    const declared = node.declaration ? sourceCode.getDeclaredVariables(node.declaration) : [];
                    const names = [
                        ...declared.filter(({ scope }) => scope.type === 'module').map(({ name }) => name),
                        ...node.specifiers.map(({ exported }) => (exported.type === 'Identifier' ? exported.name : String(exported.value))),
                    ];
                    for (const name of names) {
                        if (name !== file && name !== 'default') {
                            context.report({ data: { file, name }, messageId: 'mismatch', node });
                        }
                    }
                }
            },
        };
    },
    meta: {
        messages: { mismatch: "Export '{{name}}' must match its file name, '{{file}}'." },
        schema: [],
        type: 'problem',
    },
};
