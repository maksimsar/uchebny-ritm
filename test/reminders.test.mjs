import test from 'node:test';
import assert from 'node:assert/strict';
import { readSettings, saveReminder } from '../app/reminders.mjs';
import { STORAGE_KEY } from '../app/model.mjs';

function memoryStorage(settings) {
  const values = new Map([[STORAGE_KEY, JSON.stringify(settings)]]);
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    read: () => JSON.parse(values.get(STORAGE_KEY)),
  };
}

test('R01 — время 25:00 отклоняется без записи', async () => {
  const before = { v: 2, childId: 'anya', reminders: {} };
  const storage = memoryStorage(before);
  await assert.rejects(saveReminder(storage, () => 'anya', '25:00'), RangeError);
  assert.deepEqual(storage.read(), before);
});

test('R02 — при чтении настроек первой версии сохраняется выбранный ребёнок', () => {
  const raw = JSON.stringify({ v: 1, childId: 'misha' });
  assert.deepEqual(readSettings(raw), { v: 2, childId: 'misha', reminders: {} });
});

test('R03 — отложенная запись относится к ребёнку, выбранному при отправке', async () => {
  const storage = memoryStorage({ v: 2, childId: 'anya', reminders: {} });
  const { promise, resolve } = Promise.withResolvers();
  let selected = 'anya';
  const save = saveReminder(storage, () => selected, '18:30', () => promise);
  selected = 'misha';
  storage.setItem(STORAGE_KEY, JSON.stringify({ v: 2, childId: selected, reminders: {} }));

  resolve();
  await save;
  assert.deepEqual(storage.read(), {
    v: 2, childId: 'misha', reminders: { anya: '18:30' },
  });
});

test('R04 — изменение времени одного ребёнка сохраняет время другого', async () => {
  const storage = memoryStorage({ v: 2, childId: 'anya', reminders: { anya: '17:00', misha: '16:15' } });
  await saveReminder(storage, () => 'anya', '19:20');
  assert.deepEqual(storage.read().reminders, { anya: '19:20', misha: '16:15' });
});
