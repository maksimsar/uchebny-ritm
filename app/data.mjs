export const children = [
  { id: 'anya', name: 'Аня', className: '5 класс', initials: 'А' },
  { id: 'misha', name: 'Миша', className: '3 класс', initials: 'М' },
  { id: 'vika', name: 'Вика', className: '2 класс', initials: 'В' },
];

export const events = [
  ['a1', 'anya', 'Математика', '2026-12-13T21:15:00Z', 92],
  ['a2', 'anya', 'Русский язык', '2026-12-14T11:00:00Z', 86],
  ['a3', 'anya', 'Окружающий мир', '2026-12-15T07:30:00Z', 96],
  ['a4', 'anya', 'Математика', '2026-12-10T12:00:00Z', 90],
  ['a5', 'anya', 'Русский язык', '2026-12-11T08:30:00Z', 81],
  ['a6', 'anya', 'Математика', '2026-12-14T16:30:00Z', 100],
  ['m1', 'misha', 'Математика', '2026-12-14T09:00:00Z', 80],
  ['m2', 'misha', 'Окружающий мир', '2026-12-12T10:00:00Z', 90],
].map(([id, childId, subject, at, score]) => ({ id, childId, subject, at, score, status: 'done' }));

export const demoDate = new Date('2026-12-15T12:00:00+03:00');
