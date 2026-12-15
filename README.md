# Учебный ритм

Учебное веб-приложение для родителя. Можно выбрать ребёнка, посмотреть общий и
недельный прогресс, а также сохранить время занятий для каждого профиля.
Профили и результаты вымышлены. Расписание хранится в браузере.

[![CI](https://github.com/maksimsar/uchebny-ritm/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/maksimsar/uchebny-ritm/actions/workflows/ci.yml)

<img src="docs/mobile.png" width="300" alt="Мобильный экран с учебным прогрессом и временем занятий">

## Запуск

Нужны Node.js 22 или новее и npm.

```sh
npm ci
npm start
```

Откройте [http://127.0.0.1:4173](http://127.0.0.1:4173).

```sh
npm test
npx playwright install chromium
npm run test:e2e -- --workers=1
```

Для установленного Chrome можно передать путь к нему через `CHROME_PATH`.
Для смены порта используйте `PORT`. Остановите запущенное приложение перед
браузерными тестами, чтобы Playwright поднял собственный экземпляр сервера.

## Как повторить эксперимент

| Метка Git | Модульные, прошло / упало | Браузерные, прошло / упало |
| --- | ---: | ---: |
| `baseline-v1` | 5 / 0 | 1 / 0 |
| `weekly-red` | 5 / 5 | 2 / 1 |
| `weekly-green` | 10 / 0 | 3 / 0 |
| `reminders-red` | 10 / 4 | 3 / 2 |
| `reminders-green` | 14 / 0 | 5 / 0 |

Переключитесь на нужный тег командой `git switch --detach weekly-red` и
запустите тесты. Затем переключитесь на `weekly-green` и повторите команды.
Теги `reminders-red` и `reminders-green` проверяются так же. Девять целевых
проверок находятся в `test/`, проверка R05 — в `e2e/reminders.spec.mjs`.
Из 10 уникальных дефектов часть выявляется одновременно на двух уровнях.

[Локальные протоколы прогонов](docs/evidence) содержат фактический вывод
Node.js и Playwright. Пути к рабочим каталогам в протоколах заменены
относительными.

| Изменение | Кандидат в GitHub Actions | Исправленная версия |
| --- | --- | --- |
| [PR № 1 · Недельный отчёт](https://github.com/maksimsar/uchebny-ritm/pull/1) | [Проверки упали](https://github.com/maksimsar/uchebny-ritm/actions/runs/49565894190) | [Проверки прошли](https://github.com/maksimsar/uchebny-ritm/actions/runs/49566091639) |
| [PR № 2 · Расписание](https://github.com/maksimsar/uchebny-ritm/pull/2) | [Проверки упали](https://github.com/maksimsar/uchebny-ritm/actions/runs/49566333154) | [Проверки прошли](https://github.com/maksimsar/uchebny-ritm/actions/runs/49566612729) |

Главную ветку защищают обязательные задания `unit-tests`, `browser-tests`
и `secret-scan`. [Конфигурация CI](.github/workflows/ci.yml) запускает Node.js,
Playwright и Gitleaks. Сборка Gitleaks проверяется по SHA-256, найденные
значения маскируются.
