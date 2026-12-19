import { expect, it } from 'vitest';

it('initializes another isolated file', () => {
    expect(process.env['AKYSIL_STANDARDS_FIXTURE_SETUP']).toBe('ready');
    expect(() => console.error('isolated')).toThrow('isolated');
});
