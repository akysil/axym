// @ts-expect-error Strict null checking rejects null.
const value: string = null;

declare const fields: Record<string, string>;
// @ts-expect-error Index signatures require bracket access.
fields.key;

// @ts-expect-error All paths must return.
function classify(input: number): string | undefined {
    switch (input) {
        // @ts-expect-error Cases cannot fall through.
        case 0:
            input++;
        case 1:
            return 'small';
    }
}

class Base {
    field = 1;
}

class Derived extends Base {
    // @ts-expect-error Overrides must be explicit.
    field = 2;
}
