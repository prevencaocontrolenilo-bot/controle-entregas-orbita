import test from 'node:test'; import assert from 'node:assert/strict';
import { inSeason, approvedItems, shouldRun, flakeCount, ITEMS } from '../src/config.js';
test('temporada atravessa o ano', () => {
  assert.ok(inSeason(new Date(2026, 11, 1))); assert.ok(inSeason(new Date(2027, 0, 6)));
  assert.ok(!inSeason(new Date(2027, 0, 7))); assert.ok(!inSeason(new Date(2026, 10, 30)));
});
test('só itens aprovados', () => { assert.ok(approvedItems().every((i) => i.approved)); assert.equal(approvedItems({ a: { approved: false } }).length, 0); });
test('preferência do usuário prevalece', () => {
  assert.equal(shouldRun({ pref: 'off', date: new Date(2026, 11, 24) }), false);
  assert.equal(shouldRun({ pref: 'on', date: new Date(2026, 6, 1) }), true);
  assert.equal(shouldRun({ date: new Date(2026, 11, 24), saveData: true }), false);
});
test('movimento reduzido sem neve', () => { assert.equal(flakeCount(1920, true), 0); assert.ok(flakeCount(1920, false) <= 90); });
test('todo item tem arquivo existente', async () => {
  const { existsSync } = await import('node:fs');
  for (const v of Object.values(ITEMS)) assert.ok(existsSync(new URL('../assets/' + v.file, import.meta.url)), v.file);
});
