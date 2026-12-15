import { test, expect } from '@playwright/test';

test('R05 — при ошибке записи интерфейс сообщает об ошибке и сохраняет старое время', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('study-rhythm', JSON.stringify({
      v: 2, childId: 'anya', reminders: { anya: '17:00' },
    }));
    const store = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key === 'study-rhythm') throw new DOMException('Controlled write failure', 'QuotaExceededError');
      return store.call(this, key, value);
    };
  });

  await page.goto('/');
  const input = page.getByLabel('Время занятия');
  await expect(input).toHaveValue('17:00');
  await input.fill('18:30');
  await page.getByRole('button', { name: 'Сохранить время' }).click();
  await expect(page.getByRole('status')).toHaveText('Не удалось сохранить время. Попробуйте ещё раз.');
  await expect(input).toHaveValue('18:30');
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem('study-rhythm')));
  expect(persisted.reminders.anya).toBe('17:00');
});

test('E2E-REM-01 — расписания двух детей сохраняются после перезагрузки', async ({ page }) => {
  await page.goto('/');
  const child = page.getByLabel('Ребёнок');
  const time = page.getByLabel('Время занятия');
  const save = page.getByRole('button', { name: 'Сохранить время' });
  const status = page.getByRole('status');

  await time.fill('18:05');
  await save.click();
  await expect(status).toHaveText('Время сохранено');

  await child.selectOption('misha');
  await expect(time).toHaveValue('');
  await time.fill('17:15');
  await save.click();
  await expect(status).toHaveText('Время сохранено');

  await page.reload();
  await expect(child).toHaveValue('misha');
  await expect(time).toHaveValue('17:15');
  await child.selectOption('anya');
  await expect(time).toHaveValue('18:05');
});
