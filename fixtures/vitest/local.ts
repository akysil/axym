import assert from 'node:assert/strict';

assert.throws(() => console.error('shared', 42), /shared 42/);
assert.equal(process.env['AKYSIL_STANDARDS_FIXTURE_SETUP'], undefined);
process.env['AKYSIL_STANDARDS_FIXTURE_SETUP'] = 'ready';
