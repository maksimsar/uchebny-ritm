import { test, expect } from '@playwright/test';

test('E2E-WEEK-01 — недельный отчёт меняется вместе с ребёнком и периодом', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Ребёнок').selectOption('misha');
  const weekly = page.getByRole('region', { name: 'Неделя' });
  await expect(weekly.getByTestId('week-completed')).toHaveText('1');
  await expect(weekly.getByTestId('week-average')).toHaveText('80%');
  await weekly.getByRole('button', { name: 'Предыдущая неделя' }).click();
  await expect(weekly.getByTestId('week-average')).toHaveText('90%');
  await weekly.getByRole('button', { name: 'Следующая неделя' }).click();
  await page.getByLabel('Ребёнок').selectOption('vika');
  await expect(weekly.getByTestId('week-average')).toHaveText('—');
});

test('E2E-WEEK-02 — на телефоне управление периодом видно без горизонтальной прокрутки', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Предыдущая неделя' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});
