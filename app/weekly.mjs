const day = 86_400_000;
const moscowOffset = 3 * 60 * 60 * 1000;

export function weekRange(anchor, weekOffset = 0) {
  const local = new Date(anchor.getTime() + moscowOffset);
  local.setUTCHours(0, 0, 0, 0);
  const sinceMonday = (local.getUTCDay() + 6) % 7;
  const start = local.getTime() - (sinceMonday - weekOffset * 7) * day - moscowOffset;
  return { start, end: start + 7 * day };
}

export function weeklyReport(events, childId, anchor, weekOffset = 0) {
  const { start, end } = weekRange(anchor, weekOffset);
  const unique = new Map();
  for (const event of events) {
    const time = Date.parse(event.at);
    const inWeek = time >= start && time < end;
    if (event.childId === childId && event.status === 'done' && inWeek && !unique.has(event.id)) {
      unique.set(event.id, event);
    }
  }
  const rows = [...unique.values()];
  const sum = rows.reduce((total, event) => total + event.score, 0);
  const average = rows.length ? Math.round(sum / rows.length) : null;
  return { completed: rows.length, average, start, end };
}
