import { Rule } from 'eslint';

type Annotation = { type: string; typeArguments?: unknown; typeName?: unknown };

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
            const self = sourceCode.getDeclaredVariables(node).at(0);
            const overloaded = self?.defs.some((definition) => (definition.node as { type: string }).type === 'TSDeclareFunction');
            if (target.type !== 'ObjectPattern' || overloaded) {
                return;
            }
            const { id } = node;
            const exported = isExported(node) || self?.references.some(({ identifier }) => isExported(identifier as Rule.Node));
            const name = !id || exported ? 'Props' : `${id.name.charAt(0).toUpperCase()}${id.name.slice(1)}Props`;
            const { typeAnnotation } = target as { typeAnnotation?: { typeAnnotation: Annotation } };
            if (!isPlaced({ annotation: typeAnnotation?.typeAnnotation, name, node })) {
                context.report({ data: { name }, messageId: 'misplaced', node: target });
            }
        }

        type IsPlacedProps = { annotation?: Annotation; name: string; node: Rule.Node };
        function isPlaced({ annotation, name, node }: IsPlacedProps): boolean {
            if (annotation?.type !== 'TSTypeReference') {
                return false;
            }
            const scope = sourceCode.getScope(node);
            const reference = scope.references.find(({ identifier }) => identifier === annotation.typeName);
            const type = reference?.resolved;
            const declaration = type?.defs[0]?.node as Rule.Node | undefined;
            if (!type || !declaration) {
                // Global types need no alias, unless built from others, e.g. Pick<…>
                return !reference || !annotation.typeArguments;
            }
            if (type.defs.length > 1 || !/^TS(Interface|TypeAlias)Declaration$/.test(declaration.type) || isExported(declaration)) {
                return true;
            }
            const reused = type.references.some(
                ({ from, identifier }) => from.variableScope !== scope && !sourceCode.getAncestors(identifier as Rule.Node).includes(declaration),
            );
            const statement = (isExported(node) ? node.parent : node) as Rule.Node;

            return reused || (type.name === name && sourceCode.getTokenBefore(statement) === sourceCode.getLastToken(declaration));
        }
    },
    meta: {
        messages: { misplaced: "Declare this type as '{{name}}' directly above the function." },
        schema: [],
        type: 'suggestion',
    },
};

function isExported({ parent }: Rule.Node): boolean {
    return !!parent && parent.type.startsWith('Export');
}
