import { children, demoDate, events } from './data.mjs';
import { overview, STORAGE_KEY } from './model.mjs';
import { readSettings, saveReminder } from './reminders.mjs';
import { weeklyReport } from './weekly.mjs';

const dates = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow', day: 'numeric', month: 'long',
});
let weekOffset = 0;
const nextWeek = document.querySelector('#week-next');
const select = document.querySelector('#child');
const reminder = document.querySelector('#reminder');
const reminderTime = document.querySelector('#reminder-time');
const reminderStatus = document.querySelector('#reminder-status');
const saveButton = reminder.querySelector('button');
for (const child of children) select.add(new Option(child.name, child.id));

function render() {
  const child = children.find(({ id }) => id === select.value);
  const progress = overview(events, child.id);
  document.querySelector('#avatar').textContent = child.initials;
  document.querySelector('#profile').textContent = `${child.name} · ${child.className}`;
  document.querySelector('#all-completed').textContent = progress.completed;
  document.querySelector('#all-average').textContent = progress.average === null ? '—' : `${progress.average}%`;

  const week = weeklyReport(events, child.id, demoDate, weekOffset);
  document.querySelector('#week-period').textContent =
    `${dates.format(week.start)} — ${dates.format(week.end - 1)}`;
  document.querySelector('#week-completed').textContent = week.completed;
  document.querySelector('#week-average').textContent = week.average === null ? '—' : `${week.average}%`;
  nextWeek.disabled = weekOffset >= 0;

  const subjects = document.querySelector('#subjects');
  subjects.replaceChildren();
  if (!progress.subjects.length) subjects.textContent = 'Выполненных заданий пока нет';
  for (const subject of progress.subjects) {
    const row = document.createElement('div');
    row.className = 'subject';
    const name = document.createElement('span');
    name.textContent = subject.name;
    const bar = document.createElement('progress');
    bar.max = 100;
    bar.value = subject.average;
    bar.setAttribute('aria-label', subject.name);
    const value = document.createElement('strong');
    value.textContent = `${subject.average}%`;
    row.append(name, bar, value);
    subjects.append(row);
  }
}

document.querySelector('#week-prev').addEventListener('click', () => {
  weekOffset -= 1;
  render();
});
nextWeek.addEventListener('click', () => {
  weekOffset += 1;
  render();
});
function currentSettings() {
  try {
    return readSettings(localStorage.getItem(STORAGE_KEY));
  } catch {
    return readSettings(null);
  }
}

function renderReminder() {
  reminderTime.value = currentSettings().reminders[select.value] ?? '';
  reminderStatus.textContent = '';
}

select.value = currentSettings().childId;
select.addEventListener('change', () => {
  const settings = currentSettings();
  settings.childId = select.value;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // The parent can still switch profiles while storage is unavailable.
  }
  render();
  renderReminder();
});

reminder.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submittedChild = select.value;
  saveButton.disabled = true;
  try {
    await saveReminder(localStorage, () => select.value, reminderTime.value);
    if (select.value === submittedChild) reminderStatus.textContent = 'Время сохранено';
  } catch {
    if (select.value === submittedChild) {
      reminderStatus.textContent = 'Не удалось сохранить время. Попробуйте ещё раз.';
    }
  } finally {
    saveButton.disabled = false;
  }
});

render();
renderReminder();
