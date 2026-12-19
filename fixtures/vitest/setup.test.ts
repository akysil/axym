import { expect, it, vi } from 'vitest';

import { report } from './report.js';

it('runs local setup after shared setup with globals disabled', () => {
    expect(process.env['AKYSIL_STANDARDS_FIXTURE_SETUP']).toBe('ready');
    expect('describe' in globalThis).toBe(false);
    expect(() => report({ message: 'failure' })).toThrow('failure');
});

it('can intercept an expected error', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    report({ message: 'expected' });
    expect(spy).toHaveBeenCalledExactlyOnceWith('expected');
});

it('restores the shared handler between tests', () => {
    expect(vi.isMockFunction(console.error)).toBe(false);
    expect(() => report({ message: 'restored' })).toThrow('restored');
});
