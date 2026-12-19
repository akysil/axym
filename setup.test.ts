import { expect, it } from 'vitest';

it('fails on unexpected console errors with the original arguments', () => {
    expect(() => console.error('unexpected', 42)).toThrow('unexpected 42');
});
