import { children } from './data.mjs';
import { parseSelection, STORAGE_KEY } from './model.mjs';

const validTime = (time) => typeof time === 'string' && /^\d{2}:[0-5]\d$/.test(time);

export function readSettings(raw) {
  let stored;
  try {
    stored = JSON.parse(raw);
  } catch {
    stored = null;
  }

  const reminders = {};
  for (const { id } of children) {
    const time = stored?.reminders?.[id];
    if (validTime(time)) reminders[id] = time;
  }
  return {
    v: 2,
    childId: stored?.v === 2 ? parseSelection(raw) : children[0].id,
    reminders,
  };
}

export async function saveReminder(storage, getChildId, time, beforeWrite = () => Promise.resolve()) {
  if (!validTime(time)) throw new RangeError('Требуется время в формате ЧЧ:ММ');
  await beforeWrite();
  const childId = getChildId();
  const settings = readSettings(storage.getItem(STORAGE_KEY));
  settings.reminders = { [childId]: time };
  storage.setItem(STORAGE_KEY, JSON.stringify(settings));
}
