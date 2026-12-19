import { expect, it, vi } from 'vitest';

it('runs local setup after shared setup with globals disabled', () => {
    expect(process.env['AKYSIL_STANDARDS_FIXTURE_SETUP']).toBe('ready');
    expect('describe' in globalThis).toBe(false);
    expect(() => console.error('failure')).toThrow('failure');
});

it('can intercept an expected error', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    console.error('expected');
    expect(spy).toHaveBeenCalledOnce();
});

it('restores the shared handler between tests', () => {
    expect(vi.isMockFunction(console.error)).toBe(false);
    expect(() => console.error('restored')).toThrow('restored');
});
