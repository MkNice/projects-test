# ProjectsTest

Небольшое демо на **Angular 20** с Tailwind, сигнал-сторами и Kanban-доской. Есть список проектов, детали проекта и задачи по колонкам. Данные хранятся в `localStorage`, обновления имитируются WS-моками.
Что есть

Список проектов: поиск + фильтр по статусу.

Детали проекта: имя/владелец/дедлайн/статус + переход в Kanban.

Kanban (CDK Drag&Drop): todo / in-progress / done, быстрое добавление задачи.

Тёмная тема (Tailwind dark:), переключатель темы в UI.

Персист в localStorage, первый запуск — сид из моков.

Маршруты
/projects
/projects/:id
/projects/:id/kanban

Данные и персист

Ключи: projects:v1, tasks:v1.

Моки: src/app/core/mocks/projects.mocks.ts, src/app/core/mocks/tasks.mocks.ts.

Сбросить состояние: удалить ключи из localStorage.

Отключить WS-моки: закомментировать ws.start() в

src/app/core/facade/projects.facade.ts

src/app/core/facade/tasks.facade.ts

Инициализация фасадов

Включено через provideEnvironmentInitializer:

// app.config.ts
provideEnvironmentInitializer(() => inject(PageFacade).init());

Технологии

Angular 20 (@if, @for), Tailwind CSS, Angular CDK Drag&Drop, Signals (без NgRx), фасады (ProjectsFacade, TasksFacade, PageFacade).

## Additional Resources
https://refactoring.guru/ru/design-patterns/facade
