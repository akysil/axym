# Testing

Place `total.test.ts` beside `total.ts`. Name the suite after the unit with `describe(total, …)` so renames carry through. Write one test per distinct caller behavior, including relevant failure paths. Exercise the unit's own logic and mock its dependencies. Derive expected results from the contract, never from observed output.

## Fixture lifetime

- Put module mocks after imports. Vitest hoists `vi.mock`. Have the factory return functions that read module-level state when called after setup. Reading it during module initialization can fail before assignment.
- Declare inputs, fixtures and mock state with uninitialized `let` below the mocks, in the narrowest suite that needs them. Keep bindings needed by module mocks at module scope. Assign fresh values in `beforeEach`, including fresh nested mutable objects. This takes precedence over [hoisting](conventions.md#hoisting), even for inputs shared unchanged by several tests.
- Use nested suites for related scenarios. Apply their changes in an inner `beforeEach` after the outer setup. Override only what differs in each case. Keeping the common setup in one place minimizes line churn when a fixture changes.
- Keep intermediate results and case-specific assertions inside `it`. Use no blank lines in its body. Immutable helpers and definitions independent of test state still follow ordinary hoisting.

For example, a total adds the current fee once to the sum of the items:

```ts
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { total } from './total';

vi.mock('./fees', () => ({
    fee: (): number => charge,
}));

let charge: number;

describe(total, () => {
    let input: { items: number[] };

    beforeEach(() => {
        charge = 2;
        input = { items: [3, 5] };
    });

    it('includes an extra item when the fee is waived', () => {
        charge = 0;
        input.items.push(4);
        expect(total(input)).toBe(12);
    });

    it('includes the standard fee', () => {
        const actual = total(input);
        expect(actual).toBe(10);
    });
});
```

## Isolation

Each test must pass alone and in any order. Never run cases concurrently when they share mutable bindings. In `afterEach` or equivalent runner cleanup, restore spies, timers, globals and environment changes, and release resources even after failures. Clear call history and reset changed mock implementations before reuse. Restoring spies alone does not reset module state.

Consumers own fixture data, runner commands, environment setup and coverage thresholds.
