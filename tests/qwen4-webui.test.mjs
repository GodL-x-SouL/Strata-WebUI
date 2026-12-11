import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const root = join(import.meta.dirname, '..');
const card = readFileSync(join(root, 'src/components/NativeModels.tsx'), 'utf8').replace(/\r\n/g, '\n');

function functionSource(name) {
  const start = card.indexOf(`function ${name}(`);
  assert.ok(start >= 0, `${name} is in NativeModels.tsx`);
  const end = card.indexOf('\n}\n', start);
  return card.slice(start, end + 3);
}

test('Qwen4-35B-A3B is a selectable native family with Effort, Drafting, Conversation context and Loop', () => {
  assert.match(card, /QWEN4_FAMILY/);
  assert.match(card, /tr\("Conversation context"\)/);
  assert.match(card, /setQ4Mtp/);
  assert.match(card, /setQ4Loop/);
  assert.match(card, /Qwen4Plan/);
});

test('Qwen4Plan renders Loop (2 steps) with an info popover and one select', () => {
  const plan = functionSource('Qwen4Plan');
  assert.match(plan, /tr\("Loop \(2 steps\)"\)\}<LoopInfo\/>/);
  assert.equal((plan.match(/<Select /g) ?? []).length, 1);
});
