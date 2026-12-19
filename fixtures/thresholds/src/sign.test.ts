import { expect, it } from 'vitest';

import { sign } from './sign.js';

it('returns a negative sign', () => {
    expect(sign({ value: -2 })).toBe(-1);
    expect('describe' in globalThis).toBe(true);
});
