import { describe, expect, it } from 'vitest';

import { sign } from './sign.js';

describe(sign, () => {
    it('returns a negative sign', () => {
        expect(sign({ value: -2 })).toBe(-1);
    });
});
