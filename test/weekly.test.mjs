import test from 'node:test';
import assert from 'node:assert/strict';
import { weeklyReport } from '../app/weekly.mjs';

const anchor = new Date('2026-12-15T12:00:00+03:00');
const tuesday = '2026-12-15T08:00:00Z';
const event = (id, at = tuesday, childId = 'anya', score = 80) => (
  { id, at, childId, score, status: 'done' }
);
const report = (rows) => weeklyReport(rows, 'anya', anchor);

test('W01 — начало следующей недели не входит в отчёт', () => {
  const events = [event('1'), event('2', '2026-12-20T21:00:00Z')];
  assert.equal(report(events).completed, 1);
});

test('W02 — после полуночи в понедельник по Москве начинается новая неделя', () => {
  const events = [event('1', '2026-12-13T21:15:00Z')];
  assert.equal(report(events).completed, 1);
});

test('W03 — повторная доставка события не создаёт второе задание', () => {
  const original = event('1');
  assert.equal(report([original, { ...original }]).completed, 1);
});

test('W04 — результаты другого ребёнка не попадают в отчёт', () => {
  assert.equal(report([event('1'), event('2', tuesday, 'misha')]).completed, 1);
});

test('W05 — у пустой недели нет среднего балла', () => {
  assert.equal(report([]).average, null);
});
