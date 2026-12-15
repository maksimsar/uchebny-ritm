import { children, demoDate, events } from './data.mjs';
import { overview, parseSelection, STORAGE_KEY } from './model.mjs';

import { weeklyReport } from './weekly.mjs';

const dates = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow', day: 'numeric', month: 'long',
});
let weekOffset = 0;
const nextWeek = document.querySelector('#week-next');
const select = document.querySelector('#child');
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
select.value = parseSelection(localStorage.getItem(STORAGE_KEY));
select.addEventListener('change', () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, childId: select.value }));
  } finally {
    render();
  }
});
render();
