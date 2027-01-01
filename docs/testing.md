# Testing

[Place tests beside what they test](conventions.md#units), e.g. `getTotal.test.ts` beside `getTotal.ts`. Name the suite after the unit with `describe(getTotal, …)` so renames carry through. Write one test for each way callers use the code, including relevant failure paths. Exercise the unit's own logic and mock its dependencies. Assert what callers rely on, never implementation details or values copied from the output.

## Fixture lifetime

- Mock modules with a `vi.mock` factory after imports. Vitest hoists `vi.mock`. Have the factory return functions that read module-level state when called after setup. Reading it during module initialization can fail before assignment.
- Declare inputs, fixtures and mock state with uninitialized `let` below the mocks, before `describe`. These bindings serve the suite and let mock functions access current values. Assign fresh values in `beforeEach`, including fresh nested mutable objects. This takes precedence over [hoisting](conventions.md#hoisting), even for inputs shared unchanged by several tests.
- For a single case, override only what differs inside `it` after initialization. For a group of cases, apply shared overrides in a nested suite’s `beforeEach` after the outer setup. Keeping the common setup in one place minimizes line churn when a fixture changes.
- Keep intermediate results and case-specific assertions inside `it`. Use no blank lines in its body. Immutable helpers and definitions independent of test state still follow ordinary hoisting.

For example, a total adds the current fee once to the sum of the items:

```ts
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { getTotal } from './getTotal';

vi.mock('./fees', () => ({
    getFee: (): number => charge,
}));

let charge: number;
let input: { items: number[] };

describe(getTotal, () => {
    beforeEach(() => {
        charge = 2;
        input = { items: [3, 5] };
    });

    it('includes the standard fee', () => {
        const actual = getTotal(input);
        expect(actual).toBe(10);
    });

    it('omits a waived fee', () => {
        charge = 0;
        expect(getTotal(input)).toBe(8);
    });
});
```

## Isolation

Each test must pass alone and in any order. Never run cases concurrently when they share mutable bindings. Use runner cleanup where available. The [Vitest preset](consumption.md#vitest) restores spies, resets mocks and undoes `vi.stubEnv` and `vi.stubGlobal` before each test. Restore timers, direct assignments and any remaining state in `afterEach`. Release resources even after failures.

Consumers own fixture data, runner commands and environment setup.

## Coverage

The [Vitest configuration](consumption.md#vitest) enables coverage and requires 100% of branches, functions, lines and statements by default. The default scope is `src/**/*.{ts,tsx,mts,cts}`, including untested modules. Projects with sources elsewhere must [set their scope](consumption.md#vitest). An empty scope can pass without measuring any code.
