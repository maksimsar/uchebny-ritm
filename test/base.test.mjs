import test from 'node:test';
import assert from 'node:assert/strict';
import { overview, parseSelection, STORAGE_KEY } from '../app/model.mjs';

const rows = [
  { childId: 'anya', subject: 'Алгебра', status: 'done', score: 80 },
  { childId: 'anya', subject: 'Алгебра', status: 'done', score: 100 },
  { childId: 'anya', subject: 'Русский язык', status: 'planned', score: 20 },
  { childId: 'misha', subject: 'Алгебра', status: 'done', score: 5 },
];

test('BASE-01 — считает задания выбранного ребёнка', () => {
  assert.equal(overview(rows, 'anya').completed, 2);
});

test('BASE-02 — средний балл округляется один раз', () => {
  const events = rows.map((row, i) => i === 1 ? { ...row, score: 89 } : row);
  assert.equal(overview(events, 'anya').average, 85);
});

test('BASE-03 — разбивка по предметам исключает запланированные задания', () => {
  assert.deepEqual(overview(rows, 'anya').subjects, [{ name: 'Алгебра', completed: 2, average: 90 }]);
});

test('BASE-04 — у ребёнка без выполненных заданий балла нет', () => {
  assert.deepEqual(overview(rows, 'vika'), { completed: 0, average: null, subjects: [] });
});

test('BASE-05 — повреждённые или неизвестные настройки восстанавливаются', () => {
  assert.equal(STORAGE_KEY, 'study-rhythm');
  for (const raw of [null, '{', '{"v":1,"childId":"unknown"}']) {
    assert.equal(parseSelection(raw), 'anya');
  }
  assert.equal(parseSelection('{"v":1,"childId":"misha"}'), 'misha');
});
