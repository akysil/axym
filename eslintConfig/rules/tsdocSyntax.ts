import { join } from 'node:path';

import { TextRange, TSDocConfiguration, TSDocParser } from '@microsoft/tsdoc';
import { TSDocConfigFile } from '@microsoft/tsdoc-config';
import type { Rule } from 'eslint';
import type ts from 'typescript';

const loc = { column: 1, line: 1 };

export const tsdocSyntax: Rule.RuleModule = {
    create(context) {
        const { cwd, sourceCode } = context;
        const { program } = sourceCode.parserServices as { program?: ts.Program };
        const root = program?.getCompilerOptions().baseUrl ?? program?.getCurrentDirectory() ?? cwd;
        const configuration = new TSDocConfiguration();
        try {
            const file = TSDocConfigFile.loadFile(join(root, TSDocConfigFile.FILENAME));
            if (!file.fileNotFound) {
                if (file.hasErrors) {
                    context.report({ data: { details: file.getErrorSummary() }, loc, messageId: 'error-loading-config-file' });
                }
                try {
                    file.configureParser(configuration);
                } catch (error) {
                    context.report({ data: { details: (error as Error).message }, loc, messageId: 'error-applying-config' });
                }
            }
        } catch (error) {
            context.report({ data: { details: `Unexpected exception: ${(error as Error).message}` }, loc, messageId: 'error-loading-config-file' });
        }
        const parser = new TSDocParser(configuration);

        return {
            Program(): void {
                for (const { range, type, value } of sourceCode.getAllComments()) {
                    if (!range || type !== 'Block' || !value.startsWith('*')) {
                        continue;
                    }
                    const { log } = parser.parseRange(TextRange.fromStringRange(sourceCode.text, ...range));
                    for (const { messageId, textRange, unformattedText } of log.messages) {
                        context.report({
                            data: { unformattedText },
                            loc: { end: sourceCode.getLocFromIndex(textRange.end), start: sourceCode.getLocFromIndex(textRange.pos) },
                            messageId,
                        });
                    }
                }
            },
        };
    },
    meta: {
        messages: {
            ...Object.fromEntries(new TSDocConfiguration().allTsdocMessageIds.map((id) => [id, `${id}: {{unformattedText}}`])),
            'error-applying-config': 'Error applying TSDoc configuration: {{details}}',
            'error-loading-config-file': 'Error loading TSDoc config file:\n{{details}}',
        },
        schema: [],
        type: 'problem',
    },
};
