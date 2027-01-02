import { AST, Rule } from 'eslint';

type Annotation = { type: string; typeName?: unknown };

export const putPropsAboveFunction: Rule.RuleModule = {
    create(context) {
        const { sourceCode } = context;

        return { 'FunctionDeclaration[params.length=1]': check };

        function check(node: Rule.Node): void {
            if (node.type !== 'FunctionDeclaration') {
                return;
            }
            const [param] = node.params;
            const target = param.type === 'AssignmentPattern' ? param.left : param;
            const { typeAnnotation } = target as { typeAnnotation?: { typeAnnotation: Annotation } };
            const self = sourceCode.getDeclaredVariables(node).at(0);
            // Overloads share one variable
            if (target.type !== 'ObjectPattern' || !typeAnnotation || (self && self.defs.length > 1)) {
                return;
            }
            const uses = self?.references.map(({ identifier }) => identifier as Rule.Node) ?? [];
            const { id } = node;
            const name = !id || [node, ...uses].some(isExported) ? 'Props' : `${id.name.charAt(0).toUpperCase()}${id.name.slice(1)}Props`;
            if (!isPlaced({ annotation: typeAnnotation.typeAnnotation, name, node })) {
                context.report({ data: { name }, messageId: 'misplaced', node: target });
            }
        }

        type IsPlacedProps = { annotation: Annotation; name: string; node: Rule.Node };
        function isPlaced({ annotation, name, node }: IsPlacedProps): boolean {
            if (annotation.type !== 'TSTypeReference') {
                return false;
            }
            const type = sourceCode.getScope(node).references.find(({ identifier }) => identifier === annotation.typeName)?.resolved;
            const declaration = type?.defs[0]?.node as Rule.Node | undefined;
            if (!type || !declaration || type.defs.length > 1 || !/^TS(Interface|TypeAlias)Declaration$/.test(declaration.type) || isExported(declaration)) {
                return true;
            }
            const owners = [node, declaration].map(({ range }) => range);
            const reused = type.references.some(({ identifier: { range } }) => !owners.some((owner) => contains({ inner: range, outer: owner })));
            const statement = isExported(node) && node.parent ? node.parent : node;

            return reused || (type.name === name && sourceCode.getTokenBefore(statement) === sourceCode.getLastToken(declaration));
        }
    },
    meta: {
        messages: { misplaced: "Declare this type as '{{name}}' directly above the function." },
        schema: [],
        type: 'suggestion',
    },
};

type ContainsProps = { inner?: AST.Range; outer?: AST.Range };
function contains({ inner, outer }: ContainsProps): boolean {
    return !!inner && !!outer && outer[0] <= inner[0] && inner[1] <= outer[1];
}

function isExported({ parent }: Rule.Node): boolean {
    return !!parent && parent.type.startsWith('Export');
}
