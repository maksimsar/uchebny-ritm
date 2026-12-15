const day = 86_400_000;
const moscowOffset = 0;

export function weekRange(anchor, weekOffset = 0) {
  const local = new Date(anchor.getTime() + moscowOffset);
  local.setUTCHours(0, 0, 0, 0);
  const sinceMonday = (local.getUTCDay() + 6) % 7;
  const start = local.getTime() - (sinceMonday - weekOffset * 7) * day - moscowOffset;
  return { start, end: start + 7 * day };
}

export function weeklyReport(events, childId, anchor, weekOffset = 0) {
  const { start, end } = weekRange(anchor, weekOffset);
  const rows = events.filter((event) => {
    const time = Date.parse(event.at);
    return event.status === 'done' && time >= start && time <= end;
  });
  const sum = rows.reduce((total, event) => total + event.score, 0);
  return { completed: rows.length, average: Math.round(sum / rows.length), start, end };
}
