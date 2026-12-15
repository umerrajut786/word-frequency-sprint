import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const cases = [["beta alpha beta gamma alpha beta\ndelta alpha\n", "alpha 3\nbeta 3\ndelta 1\ngamma 1\n"], ["  solo\tsolo\r\nduo  duo duo", "duo 3\nsolo 2\n"]];
test('solves sample and edge cases', () => {
  for (const [input, expected] of cases) {
    const dir = mkdtempSync(join(tmpdir(), 'case-'));
    const inp = join(dir, 'in'), out = join(dir, 'out');
    mkdirSync(inp); mkdirSync(out);
    writeFileSync(join(inp, 'a.in'), input);
    const run = spawnSync('node', [join(root, 'main.mjs')], { env: { ...process.env, I: inp, O: out }, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.equal(readFileSync(join(out, 'a.out'), 'utf8'), expected);
  }
});
