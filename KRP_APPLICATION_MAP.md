# KRP_APPLICATION_MAP.md

**Проект:** цифровая внутренняя система организации КРП на базе OpenCase  
**Этап:** 2 — карта приложений и границ допустимых изменений (с уточнением от 2026-12-16: двухрежимная концепция и аудит существующих механизмов)  
**Статус:** `ОЖИДАЕТ ПРОВЕРКИ`  
**Дата:** 2026-12-15 (основной документ); 2026-12-16 (уточнение и аудит, раздел 8)  
**База:** OpenCase, коммит `9a890ab2cbf26524925ee7aceb72bcf633593b65`  
**Связанные документы:** `KRP_DESIGN_CONCEPT.md`, `KRP_DESIGN_SYSTEM.md`, `KRP_PROJECT_NOTEBOOK.md`.  
**Дополнение (2026-12-17):** раздел 9 фиксирует фактическую реализацию этапов 4–8, статусы и результаты проверок; раздел 8 сохранён как аудит на 2026-12-16, его вывод об отсутствии внедрённого стиля обновлён в разделе 9. Этап 9 — `ОЖИДАЕТ ПРОВЕРКИ` (публикация выполнена 2026-12-18: https://nilish33.github.io/opencase-karp/).

---

## 1. Общая карта и правила границ

### 1.1. Как система собирает экраны

- `src/App.tsx` формирует массив `apps: ShellAppDefinition[]`: `id`, `title`, `icon`, `content` (React-компонент приложения), начальные размеры/минимальные размеры, `windowClassName`, настройки мобильного размещения (`mobile.placement`, `order`, `chrome`).
- **ПК-режим:** `DesktopShell` показывает содержимое приложения внутри окна `.detective-window__body`; рамка, заголовок окна, иконка, кнопки свернуть/закрыть/развернуть, изменение размеров, док, меню приложений и рабочий стол принадлежат оболочке.
- **Телефонный режим:** при совпадении медиа-запроса `MOBILE_SHELL_QUERY = '(max-width: 760px), ((pointer: coarse) and (max-height: 500px))'` рендерится мобильная оболочка; содержимое приложения монтируется в `.detective-mobile-shell__app-layer[data-app-id]` (у контейнера `container-type: inline-size`). Статус-бар, домашний экран, док, переключатель приложений, кнопки «домой»/«закрыть» и системный жест Home принадлежат оболочке. Для `phone` задано `mobile.chrome: 'self'`, поэтому приложение показывает собственную телефонную рамку/безопасные зоны, а системный индикатор оболочки скрывается.
- **Стили приложений** лежат в `src/shell/apps/*.css` и импортируются самими компонентами; общий `detective-apps.css` импортируется из `shared.tsx`. Общие стили хоста/модальных окон — `src/styles.css`. Стили оболочки — `src/shell/desktop-shell.css`, `src/shell/mobile-shell.css`.
- **Состояние и логика** приложений полностью определяются view-моделями из `App.tsx`/`types.ts` и колбэками хоста (выбор записи, отправка команды, открытие ассета и т.п.). Оформление не должно менять ни модели, ни колбэки, ни структуру DOM/классы, на которые опираются тесты.
- **Уточнённый аудит двухрежимности (2026-12-16):** что именно OpenCase уже делает в ПК- и телефонном режимах, как работает автоматическое переключение, какие приложения имеют выделенную мобильную компоновку и какие ограничения мешают полноценному различию сред — см. раздел 8. Исходники при этом не изменялись.

### 1.2. Легенда допустимости

| Обозначение | Значение |
|---|---|
| **Можно** | Внутренний UI приложения: палитра, типографика, отступы, линии, тени, декоративные фоны, водяной знак КРП, оформление кнопок/полей/карточек/таблиц — на последующих этапах после утверждения концепции, без изменения логики и разметки. |
| **После согласования** | Спорная или пограничная зона: марка OpenCase внутри приложения, замена декоративных изображений/иконок, изменение разметки/текстов/тестов, `PhoneApp`, всё, что влияет на оболочку или другие приложения. |
| **Нельзя** | Рабочий стол, оболочка, окна, док, меню, телефонная оболочка, `PhoneApp`, настройки, модальные окна, просмотрщик ассетов, итог дела, `App.tsx`, `styles.css`, `desktop-shell.css`, `mobile-shell.css`, данные/логика/локализация/тесты без отдельного разрешения. |

### 1.3. Восемь приложений: сводная таблица

| id | Название (EN / TR) | Компонент | CSS приложения | Общие стили | Тесты | Размещение |
|---|---|---|---|---|---|---|
| `casebook` | Case Notes / Vaka Notları | `CasebookApp.tsx` (342 стр.) | `casebook-realistic.css` (1007 стр.) | `detective-apps.css` (через `AppScaffold` и общие классы) | `CasebookApp.contact-actions.test.tsx`, `player-surface-contract.test.tsx` | ПК-окно 880×676 (мин. 650×430), открыто по умолчанию; телефон: `home`, order 1 |
| `case-board` | Case Board / Vaka Panosu | `CaseBoardApp.tsx` (525 стр.) | `case-board.css` (736 стр.) | нет (собственная разметка) | `CaseBoardApp.test.tsx`, `case-board-model.test.ts`, `case-board-state.test.ts` | ПК-окно 940×650 (мин. 760×520); телефон: `home`, order 2 |
| `case-dispatch` | Case Actions / Dosya İşlemleri | `CaseDispatchApp.tsx` (362 стр.) | `case-dispatch.css` (1510 стр.) | `detective-apps.css` (через `AppScaffold`) | `CaseDispatchApp.test.tsx`, `player-surface-contract.test.tsx` | ПК-окно 820×610 (мин. 680×480); телефон: `home`, order 3 |
| `inbox` | Inbox / Gelen Kutusu | `InboxApp.tsx` (591 стр.) | `inbox-realistic.css` (1554 стр.) | нет (собственная разметка) | `InboxApp.test.tsx`, `InboxApp.attachment.test.tsx`, `InboxApp.cta.test.tsx`, `InboxApp.quick-prompts.test.tsx` | ПК-окно 900×620 (мин. 720×450); телефон: `dock`, order 1 |
| `phone` | iPhone | `PhoneApp.tsx` (973 стр.) | `phone-realistic.css` (1858 стр.) | нет | `PhoneApp.test.tsx`, `PhoneApp.controlled-contact.test.tsx` | ПК: `right-dock`, 560×540 (мин. 430×320), открыто и активно по умолчанию; телефон: `dock`, order 2, `chrome: 'self'` — **заморожено** |
| `files` | Finder | `FilesApp.tsx` (430 стр.) | `finder-realistic.css` (1097 стр.) | `detective-apps.css` (`detective-app`, `affordance-tray`, `detective-asset`, `detective-button`, `detective-empty`) | `FilesApp.test.tsx`, `player-surface-contract.test.tsx` | ПК-окно 920×620 (мин. 720×500); телефон: `dock`, order 3 |
| `web` | Safari | `WebResearchApp.tsx` (381 стр.) | `safari-realistic.css` (769 стр.) | нет | `WebResearchApp.test.tsx`, `player-surface-contract.test.tsx` | ПК-окно 960×640 (мин. 450×280); телефон: `dock`, order 4 |
| `evidence-rail` | Evidence / Questions / Kanıt / Sorular | `EvidenceQuestionsRail.tsx` (131 стр.) | нет отдельного файла — секция в `detective-apps.css` | `detective-apps.css` целиком | `player-surface-contract.test.tsx` (отдельного теста компонента нет) | ПК-окно 310×594 (мин. 280×380), не закреплено в панели задач; телефон: `home`, order 4 |

### 1.4. Границы, обязательные для всех приложений

**Нельзя изменять (оболочка, хост, спорные зоны):**

- `src/App.tsx` — состав приложений, `title`, `icon`, `windowClassName`, `initialBounds`, `minSize`, `mobile`, оркестрация, словари `SHELL_COPY`/названий;
- `src/main.tsx`, `src/styles.css`, `src/ui-locale.tsx` (логика локализации), `src/AccessibleModal.tsx`, `src/CaseOutcomeReport.tsx`;
- `src/shell/DesktopShell.tsx`, `src/shell/desktop-shell.css`, `src/shell/mobile-shell.css`, `src/shell/types.ts`, `src/shell/geometry.ts`, `src/shell/persistence.ts`;
- `src/assets/shell/*` (обои, `opencase-mark.png`, `opencase-phone-wallpaper.png`, иконки приложений, используемые оболочкой);
- `src/settings/SettingsWorkspace.tsx`, `src/settings/settings-workspace.css` — спорная зона;
- `src/shell/apps/AssetViewerDialog.tsx` и секция `.asset-viewer-dialog` в `detective-apps.css` (строки ~478–800) — спорная зона;
- `src/shell/apps/PhoneApp.tsx`, `src/shell/apps/phone-realistic.css`, а также экран `incoming-phone` (онбординг в `App.tsx`, использующий `PhoneApp`) — замороженная спорная зона;
- `cases/*`, `src/kernel/*`, `src/capabilities/*`, `src/compiler/*`, `src/case-runtime/*`, `src/browser-host/*`, `src/persistence/*`, `src/simulator/*`, `src/case-package/*`, `schema/*`, `examples/*`, `skills/*`, `server/*`, `scripts/*`, `.github/*`, `package.json`, `package-lock.json` — данные, движок, сборка и публикация.

**Безопасные правила CSS:**

1. Стилизуем только селекторы внутри корня приложения (и его потомков) и общие классы приложений (`.detective-*`, `.affordance-*`, `.deduction-board*`, `.evidence-*`, `.question-rail*`).
2. Не трогаем селекторы оболочки: `.detective-window*`, `.detective-desktop*`, `.detective-mobile-shell*` (кроме уже существующих в CSS приложения правил, которые оформляют внутренности этого же приложения в мобильном контексте), `.detective-app-menu*`, `.dock*`, `body`, `:root`.
3. Не меняем `--font-*` в `:root`; новые токены `--krp-*` определяем только на корнях приложений (или в отдельном `krp-tokens.css`, ограниченном ими).
4. Не меняем разметку и классы-хуки: тесты проверяют конкретные классы и даже точные строки CSS (`PhoneApp.test.tsx` читает `phone-realistic.css`; `InboxApp.test.tsx` проверяет наличие `opencase-mark.png`; `FilesApp.test.tsx` сверяет фрагменты HTML; `CaseDispatchApp.test.tsx` считает `<img>` и проверяет `alt=""`).
5. Иконки — `<img src="...svg">` с тонировкой через `filter`; при смене палитры пересчитывать фильтры, а не менять разметку без необходимости.
6. Водяной знак и фирменные элементы — предпочтительно через CSS (`background-image`, `::before` с `pointer-events: none`), без изменения TSX и без влияния на поток/скролл.

---

## 2. Карточки приложений

### 2.1. `casebook` — Case Notes / Vaka Notları

**Назначение.** Рабочий блокнот следователя: список заметок по делу, выбранная запись с заголовком/датой/текстом, найденные факты, ссылки на улики, доступные контактные действия (запросы к контактам/лаборатории), список открытых шагов-зацепок и доска выводов (гипотез) с кнопкой проверки вывода.

**Существующий интерфейс.**

- Корень: `<section class="detective-app casebook-app">` (через `AppScaffold`), `container-type: inline-size` у `.detective-app`, собственный фон `#fbfaf7`, чернила `#282622`, `font-family: var(--font-ui)`.
- Шапка `AppScaffold`: eyebrow, `h2` (название дела/раздела), мета-штамп фазы (`.detective-stamp`), декоративная панель `.casebook-toolbar` (`aria-hidden="true"`, две иконки: панель слева и перо).
- Три колонки `.casebook-app__layout`:
  - левая `.casebook-sidebar`: заголовок с иконкой папки и счётчиком, навигация `.detective-index` с нумерованными заметками (`01`, `02`, …), заголовком раздела и активным состоянием;
  - центральная `.casebook-editor`: декоративная панель `.casebook-editor__bar` (`aria-hidden`, 3 иконки), «лист» `.casebook-page` с eyebrow, `h3`, временем, телом `.casebook-page__body`, секцией контактных действий `.casebook-contact-actions` (статусы `ready`/`pending`/`completed`), списком находок `.casebook-page__findings` и ссылками-чипами `.detective-chip` на улики;
  - правая `.casebook-inspector`: блок зацепок `.casebook-leads` (нумерованные кнопки перехода к поверхностям `phone`/`web`/`files`/`casebook`/`inbox`) и доска выводов `.deduction-board` (статусы `ready`/`supported`/`waiting`, результат, поддержка, кнопка `.detective-button`).
- Цветовые переменные: `--casebook-accent: #d69b16`, `--casebook-accent-soft: #fff1bd`, `--casebook-line: rgba(60, 54, 42, 0.13)`, `--casebook-secondary: #746f66`, `--casebook-sidebar: #eeeae2`.
- Адаптация: `@container (max-width: 720px)` (инспектор уходит вниз, доска в 2 колонки), `@container (max-width: 350px)`, `@media (max-height: 520px)`, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`; отдельный блок `.detective-mobile-shell .casebook-app ...` (строки ~789–995) перестраивает мобильную версию.

**Элементы, которые можно оформить в стиле КРП.**

- Бумага и чернила всего приложения: фон, панели, `.casebook-sidebar`, `.casebook-editor`, `.casebook-page`, `.casebook-inspector`, разделители.
- Заголовок `h2` и заголовки записей `h3`/`h4`: `Newsreader`, eyebrow и номера — `IBM Plex Mono`.
- Активная заметка, активный вывод, кнопки `.detective-button`, чипы `.detective-chip`, счётчики `.detective-count`, штамп фазы `.detective-stamp`, пустые состояния `.detective-empty`.
- Секция `.casebook-contact-actions` (рамка-бланк, статусные метки), `.casebook-leads` (карточки-зацепки), `.deduction-board` (статусные полосы/рамки), декоративные панели `.casebook-toolbar`/`.casebook-editor__bar` (как часть оформления, без добавления интерактивности).
- Водяной знак КРП на фоне `.casebook-page`/корня, компактный знак в шапке (через CSS).
- Типографика, отступы, тени листа, скроллбары (в пределах приложения).

**Элементы, которые необходимо оставить без изменений.**

- JSX-структура и все классы-хуки (`.casebook-app`, `.casebook-page__body`, `.casebook-contact-actions`, `.detective-index`, `.deduction-board`, `.casebook-leads`, `.detective-chip` и др.).
- Логика выбора записи/вывода, `aria-*`, `aria-live`, `disabled`-состояния, обработчики, тексты и словари `LABELS`/`tr`/`en`.
- Разметка `AppScaffold` (кроме согласованного декоративного слота знака, если он будет утверждён) и поведение шапки.
- Цвета/поведение оболочки и `.detective-window--casebook` (класс задаётся в `App.tsx`, в CSS оболочки отдельных правил для него не найдено — не опираться на него).

**Потенциальные технические сложности.**

- Стили разнесены между `casebook-realistic.css` и `detective-apps.css` (секции Casebook: `.casebook-page`, `.casebook-leads`, `.deduction-board`, `.detective-chip`, `.detective-index`, `.detective-button` и др.) — правки нужно согласовывать в обоих файлах; общие классы влияют также на `case-dispatch`, `files`, `evidence-rail`.
- В `casebook-realistic.css` есть `!important` (2 правила для `font-family`) — новые правила должны учитывать специфичность.
- 50 hex- и 47 rgba-литералов при 5 переменных — потребуется замена литералов, а не только переопределение переменных.
- Мобильные переопределения используют префикс `.detective-mobile-shell`; при добавлении KRP-правил легко случайно перебить их специфичностью или порядком.
- Доска выводов и контактные действия — смысловые статусы (`ready`/`supported`/`waiting`, `pending`/`completed`), цвета должны сохранять различимость и дублироваться текстом.
- Тесты: `CasebookApp.contact-actions.test.tsx` проверяет `.casebook-page__body`, `.casebook-contact-actions` и отсутствие `.casebook-app__synopsis`; `player-surface-contract.test.tsx` — отсутствие внутренних маркеров в разметке.

**Переменные, классы, файлы.** `casebook-realistic.css` (5 переменных, 1007 строк); секции Casebook в `detective-apps.css`; `CasebookApp.tsx`; `shared.tsx` (`AppScaffold`, `EmptyState`, `CountBadge`). **Затрагиваемые файлы на следующем этапе:** `casebook-realistic.css`, `detective-apps.css` (только общие/активные секции), `krp-tokens.css`, SVG-ассет знака. `CasebookApp.tsx` — не требуется (при CSS-подходе).

---

### 2.2. `case-board` — Case Board / Vaka Panosu

**Назначение.** Интерактивная доска расследования: карточки людей и улик, свободное перемещение карточек, установка связей между ними «нитями», удаление связей, открытие фото улики в просмотрщике. Состояние позиций и связей сохраняется через `persistence`.

**Существующий интерфейс.**

- Корень `<section class="case-board-app">`: тёмный фон `#181714`, светлый текст `#f0ebe1`, `font-family: var(--font-ui)`, сетка из шапки и области доски.
- Шапка `.case-board-toolbar`: блок названия с иконкой-меткой `.case-board-toolbar__mark`, eyebrow, заголовок `strong` (название доски), описание, счётчики `.case-board-toolbar__counts` (люди, улики, связи) и кнопка очистки связей (при наличии связей).
- Область `.case-board-scroll` → `.case-board-frame` (рамка с декоративными уголками `::before/::after`, `min-width: 750px`, `padding: 13px`) → `.case-board-stage` (`min-height: 462px`, `overflow: hidden`):
  - инструкция `.case-board-instructions`;
  - пустое состояние `.case-board-empty`;
  - SVG-слой нитей `.case-board-threads` (`preserveAspectRatio="none"`, `viewBox` константы `BOARD_WIDTH`/`BOARD_HEIGHT`) с группами `.case-board-thread` (`__hit` широкая невидимая зона, `__shadow`, `__line`), кликабельными и доступными с клавиатуры;
  - карточки `.case-board-card--person` / `.case-board-card--evidence` с абсолютным позиционированием в процентах, inline-переменной `--case-board-rotation` (наклон), состояниями `is-selected`/`is-dragging`, кнопкой-булавкой `.case-board-tack`; у улик — кнопка/фото `.case-board-card__photo` с превью или заглушкой `.case-board-card__missing-image`, подпись `.case-board-card__caption`; у людей — `.case-board-person` (инициалы/портрет, имя, роль).
- Переменные: `--board-ink: #211b18`, `--board-paper: #f2ecdc`, `--case-board-rotation` (геометрия наклона, задаётся inline). Много литералов: 50 hex, 59 rgba, 11 `var()`.
- Адаптация: `@media (max-width: 900px)` (строки ~594+), `@media (max-height: 520px)`, `@media (pointer: coarse)`, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`; отдельный блок `.detective-mobile-shell .case-board-*` (строки ~607–710) для мобильной оболочки.

**Элементы, которые можно оформить в стиле КРП.**

- Тёмная поверхность доски: заменить `#181714`/коричневые оттенки на глубокий зелёно-угольный (`#18201D`/`#14201C`), сохранив контраст с бумажными карточками `#F4EFE3`.
- Шапка `.case-board-toolbar`: фон, линия, типографика (eyebrow — mono), заголовок — `Newsreader` или `Instrument Sans` по шкале, счётчики-метки, кнопка очистки связей.
- Карточки: бумажная рамка/фон, тень, наклон оставить как есть; подписи и метаданные; булавка `.case-board-tack` — латунная; нити — сургучно-красная `#8E2F2A` с тёмной тенью; выделение `is-selected` — латунная/светлая обводка, `is-dragging` — усиленная тень.
- Инструкция, пустое состояние, заглушка отсутствующего изображения, скроллбар области доски.
- Водяной знак КРП на фоне `.case-board-stage` (под карточками, очень низкая прозрачность, не поверх фото).

**Элементы, которые необходимо оставить без изменений.**

- Вся логика: перетаскивание (pointer events, `setPointerCapture`), управление с клавиатуры (стрелки, Shift, Escape), `choosePin`, `toggleConnection`, `removeConnection`, `persistence.save/reconcile`, ограничения координат `MIN_X/MAX_X/MIN_Y/MAX_Y`, `positionForPin`, `rotationForPin`, `threadPath` (включая `sag`).
- Геометрия `.case-board-frame`/`.case-board-stage` и система координат: карточки позиционируются в процентах от `.case-board-stage`, а нити рисуются в SVG с `preserveAspectRatio="none"` — изменение padding/размеров/`transform` сцены или рамки сдвинет карточки относительно нитей.
- Разметка SVG (`.case-board-thread__hit` шириной 18 для попадания, `__shadow`, `__line`), `role="button"`, `tabIndex`, `aria-label`, `aria-pressed`, live-region `.detective-sr-only`.
- Значения `--case-board-rotation` и inline-стили.
- Классы-хуки тестов: `.case-board-tack`, `.case-board-thread`, `button.case-board-card__photo`, `.case-board-card--person`.

**Потенциальные технические сложности.**

- Главный риск — сдвиг геометрии сцены: любые изменения `padding`, `border`, `min-height`, `transform`, `z-index` у `.case-board-frame`/`.case-board-stage`/`.case-board-scroll` могут нарушить соответствие карточек и нитей, особенно на разных размерах окна и на телефоне.
- `case-board` не использует контейнерные запросы (в отличие от большинства приложений): адаптация построена на `@media (max-width: 900px)` (ширина вьюпорта, а не окна) и на `.detective-mobile-shell`-переопределениях. При изменении размеров ПК-окна уже < 900 px вьюпорта правила срабатывают иначе — проверять оба случая.
- Тёмный фон и светлый текст: иконки вставляются как чёрные SVG и тонируются `filter` (4 правила) — при смене палитры пересчитать фильтры; следить за контрастом подписей на фото и на бумажных карточках.
- Фото улик — реальные изображения из ассетов; нельзя накладывать на них водяной знак или тонировать.
- Тесты: `CaseBoardApp.test.tsx` проверяет `.case-board-tack` (2 шт.), переключение `.case-board-thread` (1 → 0), `button.case-board-card__photo img[src="/api/authorized/still"]`, `.case-board-card--person`; также есть тесты модели/состояния (`case-board-model.test.ts`, `case-board-state.test.ts`), не зависящие от CSS.

**Переменные, классы, файлы.** `case-board.css` (3 переменные, 736 строк), `CaseBoardApp.tsx`, `case-board-model.ts`, `case-board-state.ts`. **Затрагиваемые файлы на следующем этапе:** `case-board.css`, `krp-tokens.css`, SVG-ассет знака. `CaseBoardApp.tsx` — не требуется.

---

### 2.3. `case-dispatch` — Case Actions / Dosya İşlemleri

**Назначение.** Оформление официальных действий по делу: рейка с реквизитами дела и статусом, документ-бланк «Одобрение и отправка» (сводка, индекс улик с прогрессом изучения, таблица улик, блок подтверждённых результатов, маршрут отправки, подписи, колонтитул), а также панель готовых к отправке действий (affordance) с уровнями риска `normal`/`consequential`/`terminal`.

**Существующий интерфейс.**

- Корень через `AppScaffold`: `.detective-app.case-dispatch-app`, шапка с eyebrow «Одобрение и отправка», `h2` «Case Operations / Dosya İşlemleri», мета `.case-dispatch-app__secure` с иконкой замка.
- `.case-dispatch` (двухколоночная сетка):
  - левая рейка `.case-dispatch__rail`: идентификация `.case-dispatch__identity` (весы + «CASE OPERATIONS»), карточка дела `.case-dispatch__case-card` (номер, подразделение), навигация `.case-dispatch__sections` (3 пункта: ожидающие операции, сводка улик со счётчиком, история отправок), блок статуса `.case-dispatch__status`.
  - правая рабочая область `.case-dispatch__workspace`: документ `.case-dispatch__document` (бланк):
    - шапка `.case-dispatch__letterhead` с эмблемой-весами `.case-dispatch__document-mark`, названием подразделения, заголовком и штампом `.case-dispatch__draft-mark` (`WORKING DRAFT` / `PENDING APPROVAL` / `CASE CLOSED` в локализациях);
    - мета-блок `.case-dispatch__document-meta` (`dl`), заголовок `.case-dispatch__document-heading`;
    - секции `.case-dispatch__report-section`: сводка (`.case-dispatch__summary`), индекс улик (`.case-dispatch__evidence`: вступление, `.case-dispatch__review-line` с `role="progressbar"` и `.case-dispatch__progress`, таблица `.case-dispatch__evidence-table`, заметка `.case-dispatch__verified-note`), маршрут (`.case-dispatch__routing` с `.case-dispatch__correspondence`);
    - подписи `.case-dispatch__signatures`, колонтитул `.case-dispatch__document-footer`;
    - панель отправки `.case-dispatch__filings`: заголовок, сетка `.case-dispatch__filing-grid` из кнопок `.case-dispatch__filing` (атрибут `data-risk`, иконка, eyebrow, название, последствие, стоимость, «Review»/«Рассмотреть»), пустое состояние `.case-dispatch__no-filing`.
- Переменные (12): `--dispatch-navy: #15293b`, `--dispatch-navy-deep: #0d1d2b`, `--dispatch-blue: #315d7c`, `--dispatch-blue-soft: #dce9ef`, `--dispatch-paper: #fbfaf6`, `--dispatch-canvas: #e9ecec`, `--dispatch-ink: #18252e`, `--dispatch-muted: #65717a`, `--dispatch-line: #d7dcdd`, `--dispatch-red: #a33b38`, `--dispatch-amber: #9c6a24`, `--dispatch-green: #1e6a57`. Покрытие переменными лучшее среди приложений: 96 hex, 41 rgba, 84 `var()`. Шрифты: 16 правил `IBM Plex Mono`, 9 — `Newsreader`, 4 — `Instrument Sans`.
- Адаптация: `@container (max-width: 790px)`, `@container (max-width: 570px)`, `@media (max-height: 520px)`, `@media (prefers-reduced-motion: reduce)`; блок `.detective-mobile-shell .case-dispatch-*` (строки ~1339–1503).

**Элементы, которые можно оформить в стиле КРП.**

- Палитра целиком через переменные `--dispatch-*` → `--krp-*` (наиболее простой и предсказуемый перевод).
- Рейка `.case-dispatch__rail`: сделать тёмно-зелёной фирменной (`--krp-brand`), латунные акценты, моноширинные реквизиты.
- Бланк `.case-dispatch__document`: бумага `--krp-paper-raised`, рамка/тень листа, `Newsreader` в заголовках, `IBM Plex Mono` в мета/таблицах, штампы-рамки, линии секций.
- Таблица улик, прогресс-бар, заметка о подтверждённых результатах, подписи, колонтитул — под общие правила таблиц/статусов КРП.
- Кнопки `.case-dispatch__filing`: бумажные карточки-команды с цветовой маркировкой риска (`data-risk`: `consequential` → `--krp-warn`, `terminal` → `--krp-signal`) и текстовой подписью; hover/focus/disabled.
- Заголовки секций `.case-dispatch__report-section h4` (нумерация `1.`, `2.`, `3.`), `.case-dispatch__filings` header.
- Знак КРП: компактный знак в шапке приложения (CSS), знак/водяная печать на бланке (например, в `.case-dispatch__document` как фон с низкой прозрачностью, не поверх текста и таблицы).
- Иконки: пересчитать `filter` (в файле всего 2 правила фильтрации, плюс `backdrop-filter`).

**Элементы, которые необходимо оставить без изменений.**

- Вся разметка и порядок секций документа: `dl`-структуры, таблица с `<caption>`, `role="progressbar"` с `aria-valuemin/max/now`, `data-risk` на кнопках, все `aria-*`, `disabled` во время `busy`.
- Тексты и словари `COPY` (`tr`/`en`), включая формулировки последствий, штампов и заголовков.
- Значения прогресса и логика `filingTreatment`, `model`, `onSubmit`.
- Классы-хуки тестов: `.case-dispatch__rail`, `.case-dispatch__document`, `.case-dispatch__workspace > .case-dispatch__filings`, `.case-dispatch__filing-meta > strong`, `.case-dispatch__evidence-table tbody tr`, `.case-dispatch-app__secure` и др.
- Количество/атрибуты `<img>`: тест проверяет `img` > 8 и `alt=""` у всех — при замене декоративных иконок сохранять количество и `alt=""`.

**Потенциальные технические сложности.**

- Плотная документная вёрстка с несколькими `@container`-порогами (790/570) и мобильными переопределениями: увеличение отступов/кегля легко приводит к переполнению таблицы или разрыву строк в узком окне; проверять 680×480 (минимум окна), 570 px и мобильный экран.
- Шрифтовые правила используют `var(--font-mono, monospace)` и `var(--font-editorial, serif)` с fallback; при определении `--krp-font-*` не ломать fallback-цепочки.
- Секция `.case-dispatch__filing` содержит много вложенных подписей и иконок; цвета риска должны оставаться различимыми на бумаге и на мобильном, а состояние `disabled` — читаемым.
- В файле есть `backdrop-filter` у шапки — на слабых устройствах/в тёмных темах учитывать производительность; в концепции A не усиливать размытие.
- В `detective-apps.css` общие `.detective-*` классы используются и этим приложением (`detective-app__header`, `detective-app__meta`, `detective-button` и др.) — правки общих стилей затрагивают и `case-dispatch`.

**Переменные, классы, файлы.** `case-dispatch.css` (12 переменных, 1510 строк), `CaseDispatchApp.tsx`, `shared.tsx` (`AppScaffold`). **Затрагиваемые файлы на следующем этапе:** `case-dispatch.css`, `detective-apps.css` (общие `.detective-*`), `krp-tokens.css`, SVG-ассет знака. `CaseDispatchApp.tsx` — не требуется.

---

### 2.4. `inbox` — Inbox / Gelen Kutusu

**Назначение.** Внутренняя рабочая переписка: каналы (включая защищённый канал `forensics`), личные сообщения, лента сообщений с вложениями и CTA-кнопками, быстрые запросы (quick prompts) в криминалистическом канале, поле ответа.

**Существующий интерфейс.**

- Корень `<section class="inbox-workspace">`: `container-type: inline-size`, сетка `38px / 1fr`; переменные: `--workspace-aubergine: #3f0e40`, `--workspace-aubergine-deep: #260627`, `--workspace-sidebar: #4a154b`, `--workspace-sidebar-active: #1164a3`, `--workspace-ink: #1d1c1d`, `--workspace-muted: #616061`, `--workspace-line: #dddddd`, `--workspace-hover: #f8f8f8`; 76 hex, 42 rgba, 33 `var()`.
- Верхняя панель `.workspace-topbar`: декоративная кнопка истории, строка поиска `.workspace-search`, иконка помощи.
- `.workspace-shell` (3 колонки):
  - узкий рейл `.workspace-rail`: `.workspace-mark` с `<img src={opencaseMark}>` (марка OpenCase из `src/assets/shell/opencase-mark.png`), пункты навигации (Home/Activity/Mentions/Files) и аватар пользователя `.workspace-user-avatar` с точкой онлайн-статуса;
  - `.workspace-sidebar`: заголовок рабочего пространства со статусом, `.workspace-channels` (пункт Inbox со счётчиком непрочитанных, группы каналов `.workspace-channel-group` с кнопками-каналами и `.workspace-channel-group--messages` со списком личных диалогов и мини-аватарами);
  - `.workspace-conversation`: заголовок канала/диалога (`.workspace-channel-title`, `.workspace-lead` для forensics, декоративные инструменты `.workspace-conversation__tools`), лента `.workspace-messages` (интро канала, сообщения `.workspace-message` с направлениями `data-direction`, системные сообщения `.workspace-message__system-row`, аватары, вложения `.workspace-image-attachment*`, CTA `.workspace-message__cta`, индикатор печати `.workspace-typing`), панель быстрых запросов `.workspace-quick-prompts` (`.workspace-quick-prompt`), форма ответа `.workspace-composer` (textarea, декоративные инструменты, кнопка отправки), пустое состояние `.workspace-empty`.
- Адаптация: `@media (hover: none), (pointer: coarse)`, `@container (max-width: 690px)`, `@container (max-width: 500px)`, `@media (max-height: 620px)`, `@media (prefers-reduced-motion: reduce)`, `@media (forced-colors: active)`; обширный мобильный блок `.detective-mobile-shell .inbox-workspace ...` (строки ~1205–1512).

**Элементы, которые можно оформить в стиле КРП.**

- Вся цветовая схема приложения: заменить сливовые тона на фирменную гамму КРП (тёмно-зелёный рейл/сайдбар `#1F3D36`/`#142B26`, бумажная лента сообщений `#F4EFE3`/`#FBF8F0`, активный канал — латунная/светлая черта или `--krp-brand-tint`, акцент активного канала вместо синего `#1164a3` — `--krp-brand`).
- Типографика: заголовки каналов/сообщений, метаданные, `time` — по шкале КРП; CTA и быстрые запросы — по стилю кнопок/карточек КРП.
- Верхняя панель, поле поиска, композер, быстрые запросы, вложения, пустое состояние, бейджи непрочитанного и счётчики.
- Водяной знак КРП на фоне ленты сообщений/сайдбара (очень низкая прозрачность; не поверх текста сообщений и изображений-вложений).

**Элементы, которые необходимо оставить без изменений.**

- Вся логика: выбор канала/треда, `selectedChannelId`, автоскролл ленты, стриминг (`StreamingText`), `submitReply`, quick prompts, CTA, вложения; `aria-live`, `aria-busy`, `aria-current`, `disabled`.
- Разметка, классы и все обработчики; тексты `LABELS`/`DEFAULT_CHANNELS`/`tr`/`en`.
- **Марка OpenCase в `.workspace-mark`** (`opencase-mark.png`): тест `InboxApp.test.tsx` (строка 68) прямо проверяет наличие `opencase-mark.png` в разметке. Замена марки на знак КРП потребует изменения TSX (импорт другого ассета) и теста — только после отдельного разрешения директора. До решения марку не трогать; знак КРП можно добавить как фоновый водяной знак в другие зоны (не подменяя `opencase-mark.png`).
- Классы-хуки тестов: `.workspace-message__cta`, `.workspace-quick-prompts`, `.workspace-quick-prompt`, `button.workspace-image-attachment__preview`, `div.workspace-image-attachment__preview` и др.

**Потенциальные технические сложности.**

- Приложение самое «недокументное» по исходной стилистике (Slack-подобное): замена aubergine-палитры на зелёно-бумажную — заметная переработка (76 hex + 42 rgba, только 8 переменных); нужно пройти по всем вложенным элементам (рейл, сайдбар, активные пункты, фокус, hover, бейджи, вложения, композер, быстрые запросы, индикатор печати).
- Много мобильных переопределений (строки 1205–1512) и контейнерных порогов (690/500): мобильная версия скрывает часть элементов (рейл, заголовки групп и т.п.) — новые стили не должны вернуть скрытое или сломать сетку.
- 33 использования `var()` против 76 hex/42 rgba — значительная часть цветов задана литералами; есть `!important` (1 правило).
- Иконки тонируются `filter` (2 правила, в том числе `brightness(0) invert(1)` для тёмных поверхностей); при смене фона иконок на светлом/тёмном фоне пересчитать фильтры.
- Вложения-изображения — реальные ассеты; водяной знак не должен перекрывать превью.
- Тест `InboxApp.test.tsx` проверяет `opencase-mark.png`; любые изменения `workspace-mark` без согласования сломают тест.

**Переменные, классы, файлы.** `inbox-realistic.css` (8 переменных, 1554 строки), `InboxApp.tsx` (импортирует `opencase-mark.png` из `src/assets/shell/`). **Затрагиваемые файлы на следующем этапе:** `inbox-realistic.css`, `krp-tokens.css`, SVG-ассет знака (фоновый водяной знак). `InboxApp.tsx` — **не изменять** без отдельного решения по марке.

---

### 2.5. `phone` — iPhone (замороженная спорная зона)

**Назначение.** Телефон следователя: домашний экран с сеткой приложений и действиями (affordances), список контактов, карточка контакта с быстрыми действиями (звонок/интервью, запрос по делу, сообщение), недавние звонки с фильтром «все/пропущенные», экраны входящего/активного/исходящего звонка с транскриптом и Siri-волной. Тот же компонент используется в онбординге (`incoming-phone` в `OpeningDesktop`) до старта дела.

**Существующий интерфейс.**

- Корень `<section class="phone-realistic">`: `container-type: inline-size`, фон `#f2f2f7`, iOS-подобная стилистика; переменные `--iphone-blue: #087af5`, `--iphone-green: #2bc55b`, `--iphone-red: #ff453a`, `--iphone-label: #161617`, `--iphone-secondary: #6d6d72`, `--iphone-separator: rgba(60,60,67,0.16)`, `--iphone-shell-safe-top/right/bottom/left`, `--iphone-list-separator-inset: 54px`.
- Элементы: `StatusBar` (`.iphone-status`, `.iphone-dynamic-island`, время, сеть, батарея), домашний экран `.iphone-home` с фоном `opencase-phone-wallpaper.png` и надписью `<strong>opencase</strong>`, сетка приложений `.iphone-app-grid`, экраны `.iphone-app-screen` (контакты, карточка контакта `.iphone-contact-detail`, недавние звонки), экраны вызова `.iphone-incoming`, `.iphone-active-call`, `OutgoingCallScreen`, Siri-волна (canvas + fallback), нижняя панель `.iphone-tab-bar`, индикатор жеста `.iphone-home-indicator`.
- На ПК телефон размещён в правом доке (`placement: 'right-dock'`), оболочка оформляет его тёмной рамкой `.detective-window.is-docked-right` (правила в `phone-realistic.css` и `detective-apps.css`). На телефоне `mobile.chrome: 'self'`: приложение само учитывает безопасные зоны, а оболочка скрывает собственный индикатор Home.
- Тесты: `PhoneApp.test.tsx` читает `phone-realistic.css` и проверяет точные объявления (`--iphone-list-separator-inset: 54px`, `.iphone-list li + li::before`, отсутствие `margin-left` у `.iphone-list li + li`, наличие блока `prefers-reduced-motion` с конкретными правилами для `.iphone-siri-wave__canvas`/`.iphone-siri-wave__fallback`); `PhoneApp.controlled-contact.test.tsx` проверяет поведение экранов.

**Элементы, которые можно оформить в стиле КРП.**

- **На этапе 2 — ничего.** По заданию директора общая структура телефона и спорные компоненты не изменяются. `PhoneApp`/`phone-realistic.css` заморожены до отдельного письменного решения.
- Если директор позже разрешит ограниченное оформление (только после отдельного согласования): потенциально — внутренние контентные поверхности (карточка контакта `.iphone-contact-detail`, список контактов/недавних звонков, блок заметок звонка `.iphone-transcript`) за счёт цветовых акцентов и типографики; но не статус-бар, не Dynamic Island, не home indicator, не tab bar, не структура экранов, не Siri-волна, не экраны входящего звонка онбординга.

**Элементы, которые необходимо оставить без изменений.**

- Всё: рамка/структура телефона, статус-бар, домашний экран (обои `opencase-phone-wallpaper.png`, надпись `opencase`), сетка приложений, навигация, экраны звонков, Siri-волна, tab bar, home indicator, безопасные зоны, классы и точные CSS-объявления, проверяемые тестами.
- Спорные правила в `phone-realistic.css` для `.detective-window.is-docked-right` и в `detective-apps.css` (секция `.detective-window.is-docked-right .phone-app` — устаревшие/фоновые правила) не трогать.

**Потенциальные технические сложности.**

- Любая правка `phone-realistic.css` рискует сломать проверки точных строк в `PhoneApp.test.tsx` и задеть `incoming-phone` (онбординг).
- На ПК телефон имеет собственную тёмную рамку оболочки; на телефоне — `chrome: 'self'` и safe-area. Водяной знак КРП внутри телефона недопустим.
- Диссонанс между светлым iOS-стилем и будущим стилем КРП смягчается выбором направления A (тёплый светлый стиль), но не устраняется полностью — это осознанное решение в пользу сохранности телефона.

**Переменные, классы, файлы.** `phone-realistic.css` (11 переменных, 1858 строк), `PhoneApp.tsx` (973 строки), `src/assets/shell/opencase-phone-wallpaper.png`, `src/assets/shell/phone.png` (иконка приложения в оболочке). **Затрагиваемые файлы на следующем этапе:** нет.

---

### 2.6. `files` — Finder

**Назначение.** Архив файлов и улик дела: список записей с фильтрацией по избранному/новым/рассмотренным и поиском, панель действий (affordance), инспектор выбранной записи с превью изображений/аудио/видео, сводкой, находками, метаданными и кнопкой рассмотрения (`Inspect`/`Reviewed`).

**Существующий интерфейс.**

- Корень `<section class="detective-app files-app finder-app">`: наследует контейнерные стили `.detective-app`; переменные `--finder-blue: #1677d2`, `--finder-blue-soft: rgba(20,113,204,0.14)`, `--finder-canvas: #f6f7f8`, `--finder-sidebar: rgba(226,230,233,0.88)`, `--finder-panel: #ffffff`, `--finder-line: rgba(34,42,49,0.13)`, `--finder-text: #202327`, `--finder-muted: #737980`, `--finder-red: #df4b55`, `--finder-green: #48a072`; 36 hex, 46 rgba, 32 `var()`. `::after` (общая текстура `.detective-app`) скрыт.
- `.finder-app__chrome`: шапка `.finder-toolbar` (декоративные стрелки навигации, расположение с иконкой папки и хлебными крошками, переключатель вида, поле поиска `.finder-search`), ниже — общая панель команд `<AffordanceTray>` (`.affordance-tray`, `.affordance-command`).
- `.finder-app__workspace` (3 колонки):
  - `.finder-sidebar`: секции «Избранное» (Недавние, Файлы), «Расположения» (Компьютер, Архив дела), «Теги» (Новые, Рассмотренные) с кнопками-фильтрами и счётчиками;
  - `.finder-file-list`: заголовок и счётчик, колонки `.finder-file-list__columns`, список записей (кнопки с иконкой типа файла, названием, типом/источником, датой, статусом `.finder-status--new/observed`), футер со счётчиком;
  - `.finder-inspector`: шапка с иконкой/названием/статусом, превью активов (`FinderAssetPreview`, нативные `<audio controls>`/`<video controls>`, изображения), сводка, находки, метаданные (`dl`), быстрые действия с кнопкой «Рассмотреть»/«Рассмотрено»; пустое состояние.
- Адаптация: `@container (max-width: 880px)`, `@container (max-width: 650px)`, `@container (max-width: 430px)`, `@media (max-height: 520px)`, `@media (prefers-reduced-motion: no-preference)`; мобильный блок `.detective-mobile-shell .finder-*` (строки ~933–1090).

**Элементы, которые можно оформить в стиле КРП.**

- Палитра: `--finder-*` → `--krp-*` (кремовая бумага, тёмно-зелёные активные строки/ссылки, латунные линии, сургучный/зелёный статусы; синий `#1677d2` заменить фирменным зелёным/латунью).
- Шапка `.finder-toolbar`, поле поиска, переключатель вида, панель команд `.affordance-tray` (общие стили).
- Сайдбар-«реестр»: заголовки секций (mono uppercase), активные фильтры, счётчики.
- Список файлов и инспектор: заголовки, колонки (mono), строки, статусы `.finder-status`, превью (рамка/фон вокруг медиа, не поверх изображений), находки, метаданные, кнопка рассмотрения.
- Водяной знак КРП на фоне списка/инспектора/пустого состояния, компактный знак в шапке (CSS).
- Иконки: 15 правил `filter` — пересчитать под новую палитру.

**Элементы, которые необходимо оставить без изменений.**

- Логика фильтрации/поиска (`filter`, `query`, `visibleRecords`, `selected`), обработчики выбора/рассмотрения/открытия ассета/affordance, `busy`.
- `aria-label`, `aria-pressed`, `aria-current`, `aria-live`, `role="status"`, подписи и словари `LABELS` (`tr`/`en`).
- Нативные элементы `<audio controls>`, `<video controls>`, `<img loading="lazy">`, `<figure class="detective-asset">` и их разметка (тест `FilesApp.test.tsx` сверяет HTML: наличие `<img>`, `<audio controls>`, `<video controls>`, отсутствие `href`/`download`, классы `.detective-asset`, `.detective-asset__preview`, `.finder-toolbar`, `.finder-sidebar`, `.finder-file-list__columns`, `.finder-inspector`, `.finder-folder`, `.finder-search__icon`, `.finder-sidebar-icon--*` и др.).
- Общие классы `.detective-app`, `.affordance-tray`, `.detective-empty`, `.detective-asset*`, `.detective-button` (используются и другими приложениями — менять согласованно).
- Мобильные переопределения, скрывающие второстепенные колонки/сайдбар.

**Потенциальные технические сложности.**

- 3 контейнерных порога (880/650/430) + мобильный блок; изменение размеров/отступов инспектора и списка легко ломает сетку на промежуточных ширинах ПК-окна (минимум 720×500).
- Большое количество иконок `lucide-static` (около 20 импортов в `FilesApp.tsx`) с разными `filter`-цепочками (15 правил) — при смене палитры нужен систематический пересчёт тонировки; часть иконок — контентные (типы файлов, статусы).
- В инспекторе выводятся реальные ассеты (фото, аудио, видео); стили не должны менять их пропорции/читаемость, водяной знак не должен перекрывать превью.
- Селекторы `.files-app`, `.file-inspector*`, `.detective-asset*` частично определены в `detective-apps.css` (общие/устаревшие секции) — проверять, какой файл реально задаёт стиль, и не дублировать правила.
- Тест `FilesApp.test.tsx` чувствителен к точным фрагментам HTML/классам, включая классы общих компонентов.

**Переменные, классы, файлы.** `finder-realistic.css` (10 переменных, 1097 строк), `FilesApp.tsx`, `shared.tsx` (`AffordanceTray`, `EmptyState`, `CountBadge`, `detective-asset*`). **Затрагиваемые файлы на следующем этапе:** `finder-realistic.css`, `detective-apps.css` (общие `.detective-*`/`.affordance-*`/`.detective-asset*`), `krp-tokens.css`, SVG-ассет знака.

---

### 2.7. `web` — Safari (веб-поиск)

**Назначение.** Встроенный браузер для поиска информации: стартовая страница с предложенными запросами, избранным и отчётом о приватности; страница результатов поиска; страница статьи/сайта с адресом, заголовком, автором и текстом; адресная строка с поиском и кнопкой перехода, вкладка, кнопки истории.

**Существующий интерфейс.**

- Корень `<section class="safari-app">`: `container-type: inline-size`, переменные `--safari-bg: #f5f5f7`, `--safari-bar: rgba(234,234,236,0.96)`, `--safari-field: rgba(255,255,255,0.84)`, `--safari-line: rgba(24,25,29,0.14)`, `--safari-line-soft: rgba(24,25,29,0.08)`, `--safari-text: #1d1d1f`, `--safari-muted: #6e6e73`, `--safari-blue: #0a67c7`, `--safari-blue-soft: #e9f3ff`; 22 hex, 37 rgba, 33 `var()`.
- `.safari-chrome`: панель вкладок `.safari-tabs` (кнопка «боковая панель» — `disabled`, активная вкладка `.safari-tab` с иконкой-компасом, названием и крестиком, кнопка новой вкладки — `disabled`), панель инструментов `.safari-toolbar` (история: назад `.safari-back` активна при открытой странице, вперёд — `disabled`; форма `.safari-address` с иконкой замка, полем ввода и кнопкой поиска `.safari-address__go`).
- `.safari-viewport`:
  - `.safari-suggestions` — предложенные запросы (когда не стартовая страница и есть affordances);
  - `.safari-webpage`: `.safari-webpage__sitebar` (иконка, URL, значок режима чтения) и `.safari-article` (URL, `h1`, byline, абзацы);
  - `.safari-start-page`: hero с компасом, секции предложенных запросов и избранного (4 элемента `.safari-favorites li`), отчёт о приватности `.safari-privacy-report`;
  - `.safari-search-page`: заголовок с запросом и количеством результатов, `.safari-results` (карточки результатов: источник, URL, заголовок-кнопка, фрагмент, кнопка-закладка `.safari-bookmark`), пустое состояние `.safari-no-results`.
- Адаптация: `@container (max-width: 590px)`, `@container (max-width: 430px)`, `@media (max-height: 520px)`, `@media (prefers-reduced-motion: reduce)`; мобильный блок `.detective-mobile-shell .safari-*` (строки ~651–765).

**Элементы, которые можно оформить в стиле КРП.**

- Палитра браузера: бумажный канвас/панели, тёмно-зелёная активная вкладка или латунная линия, бумага статьи, фирменные ссылки/фокус.
- Панель вкладок и инструментов, адресная строка (рамка 1 px, латунный/зелёный акцент, mono-адрес или `Instrument Sans`), кнопка перехода, иконки-«лок» и компас.
- Стартовая страница: hero, карточки предложенных запросов, избранное, отчёт о приватности.
- Результаты поиска: карточки-листы, заголовки (Newsreader или Instrument Sans), источник/URL (mono), кнопка-закладка, пустое состояние.
- Страница статьи: колонка чтения на бумаге, `Newsreader` для `h1` и текста, ограничение ширины строки, межстрочное расстояние — аккуратно, не ломая переносы.
- Шапка/фон: водяной знак КРП на фоне стартовой/поисковой страницы (не поверх текста статьи), компактный знак в шапке вкладки/панели.
- Иконки: 8 правил `filter` — пересчитать.

**Элементы, которые необходимо оставить без изменений.**

- Логика: `isStartPage`, `editingAddress`/`addressDraft`, `submitSearch`, `onQueryChange`, `onSearch`, `onOpenResult`, `onClosePage`, `onToggleSaved`, `onAffordance`, `busy`/`model.searching`.
- Разметка и классы: `.safari-chrome`, `.safari-tabs`, `.safari-toolbar`, `.safari-address`, `.safari-viewport`, `.safari-start-page`, `.safari-favorites li` (4 шт.), `.safari-results`, `.safari-article`, `.safari-back` и др.
- `disabled`-состояния кнопок (боковая панель, новая вкладка, вперёд, закладка без обработчика), `aria-label`, `role="search"`, `aria-live`, `aria-busy`.
- Тексты и словари `LABELS`, `START_FAVORITES` (`tr`/`en`).
- Тест `WebResearchApp.test.tsx`: наличие `.safari-chrome`, `.safari-start-page`, 4 избранных, более 10 иконок с `alt=""`, значение адресной строки, активная кнопка «назад», вызовы `onSearch`/`onAffordance`/`onOpenResult`/`onToggleSaved`.

**Потенциальные технические сложности.**

- Страница статьи и результаты — длинные тексты; при смене шрифтов/цветов/ширины колонки легко ухудшить читаемость или получить переполнение на узком окне (минимум окна 450×280 — очень компактно).
- Контейнерные пороги 590/430 и мобильный блок: на телефоне скрываются некоторые элементы панели; нужно сохранить поведение.
- В `safari-realistic.css` есть глобально-локальное правило `.safari-app *::before, .safari-app *::after { box-sizing: border-box; }` и правила для `input`/`button` — учитывать при добавлении своих псевдоэлементов (водяной знак лучше на самом `.safari-app::before`).
- Иконки тонируются через `filter` (8 правил) — пересчёт под палитру.
- Заголовок вкладки и адресная строка должны оставаться читаемыми при длинных URL/запросах (обрезка текста уже реализована — не ломать `overflow`/`text-overflow`).

**Переменные, классы, файлы.** `safari-realistic.css` (9 переменных, 769 строк), `WebResearchApp.tsx`. **Затрагиваемые файлы на следующем этапе:** `safari-realistic.css`, `krp-tokens.css`, SVG-ассет знака. `WebResearchApp.tsx` — не требуется.

---

### 2.8. `evidence-rail` — Evidence / Questions / Kanıt / Sorular

**Назначение.** Узкая вспомогательная панель-реестр: список улик (номер, тип ассета, название, источник, индикатор «рассмотрено/новое») и список вопросов дела (открытые/отвеченные, текст, детали, статус) с переходом к выбранному элементу.

**Существующий интерфейс.**

- Корень `<aside class="evidence-questions">` — единственное приложение без собственного CSS-файла; все стили находятся в `detective-apps.css` (секция «Evidence and questions rail», строки ~1825–1965, плюс общие `--detective-*` в начале файла).
- `container-type: inline-size`, сетка из двух секций `minmax(0, 1.1fr) / minmax(0, 0.9fr)`, `min-width: 240px`, фон — вертикальный градиент бумаги (`--detective-paper-light` → `--detective-paper-deep`), левая граница 1 px `--detective-ink`.
- Секции `<section>` с собственным скроллом, заголовок `.evidence-questions__header` (sticky, `h2` моноширинный uppercase, `CountBadge`), списки:
  - `.evidence-rail`: кнопки с номером `.evidence-rail__number` (цвет `--detective-signal`), `AssetGlyph` (буквенный ярлык типа), названием/источником, точкой-индикатором `i` (латунная рамка у нового, зелёная заливка `is-observed`);
  - `.question-rail`: кнопки с круглым знаком `.question-rail__mark` (`?` или `✓`), текстом/деталями, статусом `em` (Open/Answered), `data-status="answered"`.
- Пустые состояния — общий `EmptyState`; счётчики — общий `CountBadge`; иконки типов — `AssetGlyph` (моноширинные буквы).
- Адаптация: собственный `@container (max-width: 760px/540px)` в `detective-apps.css` (в основном для других классов), отдельных `.detective-mobile-shell`-правил для этой панели нет; на телефоне открывается как полноэкранное приложение (`home`, order 4). Размеры по умолчанию: 310×594, минимум 280×380, `min-width` 240 px в CSS.

**Элементы, которые можно оформить в стиле КРП.**

- Вся секция `.evidence-questions`: фон (бумага/канвас), границы, sticky-заголовки, типографика заголовков (mono uppercase), счётчики, пустые состояния.
- Списки улик и вопросов: активные состояния (сейчас латунная/сигнальная черта слева), hover, номера, знаки `?`/`✓`, статусные точки, разделители.
- Водяной знак КРП в нижней части панели/фона (очень низкая прозрачность; панель узкая — знак небольшой или скрывается на самых узких ширинах).
- Компактный знак КРП в заголовках секций (CSS) — по согласованию с общим подходом.

**Элементы, которые необходимо оставить без изменений.**

- Разметка `<aside>`, `<section>`, `<header>`, `<ol>`, `<li>`, `<button>`; классы `.evidence-questions*`, `.evidence-rail*`, `.question-rail*`, `.detective-asset-glyph*`, `.detective-count`, `.detective-empty`.
- Обработчики `onSelectEvidence`, `onSelectQuestion`, `aria-current`, `aria-label` (в том числе `aria-label` у индикатора `i`: «Reviewed»/«New»), `data-status`, `role="status"` у пустых состояний.
- Тексты и словари `LABELS` (`tr`/`en`), включая `noEvidence`, `noQuestions`, `observed`, `available`, `open`, `answered`.
- Общие переменные `--detective-*` и общие классы в `detective-apps.css`, используемые другими приложениями (менять только согласованно).

**Потенциальные технические сложности.**

- Нет собственного CSS-файла: любые правки идут в общий `detective-apps.css`, который содержит также стили просмотрщика `.asset-viewer-dialog` (не трогать) и активные/устаревшие секции других приложений — нужна особая аккуратность с областью правок.
- Панель очень узкая (280–390 px): длинные названия улик/вопросов обрезаются (`text-overflow: ellipsis`) — при смене шрифтов/отступов следить, чтобы не пропал текст и не появились горизонтальные переполнения; водяной знак не должен мешать чтению.
- Две независимо скроллируемые секции в фиксированной сетке `1.1fr/0.9fr`; изменение высоты заголовков/паддингов влияет на обе.
- Общие `EmptyState`/`CountBadge`/`AssetGlyph` используются и в других приложениях — правки в них затронут `casebook`, `case-dispatch`, `files`.
- Отдельного компонентного теста нет; покрытие ограничено `player-surface-contract.test.tsx` (проверяет отсутствие утечки внутренних идентификаторов в разметку).

**Переменные, классы, файлы.** `detective-apps.css` (секция evidence/questions + `--detective-*`), `EvidenceQuestionsRail.tsx` (131 строка), `shared.tsx`. **Затрагиваемые файлы на следующем этапе:** `detective-apps.css` (секция `.evidence-questions` и общие `.detective-*`), `krp-tokens.css`, SVG-ассет знака. `EvidenceQuestionsRail.tsx` — не требуется.

---

## 3. Общие внутренние компоненты и `detective-apps.css`

### 3.1. `src/shell/apps/shared.tsx`

| Компонент | Классы | Где используется | Что можно менять | Ограничения |
|---|---|---|---|---|
| `AppScaffold` | `.detective-app`, `.detective-app__header`, `.detective-app__heading`, `.detective-app__meta`, `.detective-app__toolbar`, `.detective-app__body` | `CasebookApp`, `CaseDispatchApp` (а также `FilesApp` использует класс `.detective-app` напрямую) | Оформление шапки, заголовков, мета, тулбара, фона, псевдоэлементов | Не менять структуру `section/header/div`, `aria-label`, порядок блоков; слот знака — только по согласованию |
| `EmptyState` | `.detective-empty` | `CasebookApp`, `FilesApp` (и др. при наличии) | Рамка, фон, типографика, декоративный знак | `role="status"`, символ `∅`, текст не менять |
| `CountBadge` | `.detective-count` | `CasebookApp`, `EvidenceQuestionsRail` | Форма, цвета, шрифт | `aria-label` `${label}: ${value}` не менять |
| `AffordanceTray` | `.affordance-tray`, `.affordance-command`, `.is-terminal`, `.is-consequential`, `data-risk` | `FilesApp` (и др.) | Карточки-команды, риск-маркировка, иконка-стрелка, hover/focus/disabled | `aria-label`, `aria-busy`, `disabled`, `data-risk`, тексты |
| `AssetGlyph` | `.detective-asset-glyph`, `--image/audio/video/document/file` | `EvidenceQuestionsRail` (и др.) | Цвета/рамки ярлыков | Буквенные обозначения и локализация `ASSET_GLYPHS` |
| `AssetPreview` | `.detective-asset`, `.detective-asset__preview`, `.detective-asset__caption` | `FilesApp` (через `FinderAssetPreview` использует те же классы) | Рамка, фон, подписи | Нативные `<audio controls>`/`<video controls>`, `loading="lazy"`, `figure/figcaption`, отсутствие `href/download` (проверяется тестом) |

### 3.2. `detective-apps.css` — зоны повышенной ответственности

- Секция `.asset-viewer-dialog` (строки ~478–800) — стили спорного `AssetViewerDialog`; **не изменять** до отдельного решения.
- Общие токены и примитивы (`.detective-app`, `.detective-app__header`, `.detective-button`, `.detective-chip`, `.detective-stamp`, `.detective-empty`, `.detective-count`, `.detective-section-title`, `.detective-index`, `.affordance-*`, `.detective-asset*`) — используются несколькими приложениями; изменения должны проверяться на всех затронутых приложениях.
- Секции, оставшиеся от прежних версий приложений (`.casebook-app__synopsis`, `.mailbox`, `.contact-list`, `.phone-app`, `.active-call`, `.incoming-call`, `.file-inspector`, `.file-shelf`, `.research-results`, `.research-address`, `.research-save`, `.conversation`, `.phone-transcript__word` и т.п.), частично не используются текущими компонентами (например, `PhoneApp` теперь использует `phone-realistic.css` и классы `.iphone-*`). Не удалять их без анализа: на них могут ссылаться старые тесты/устаревшие селекторы; при оформлении KRP править только реально активные селекторы.
- В файле есть `!important` (в том числе в правилах `font-family`) и медиа/контейнерные запросы в конце файла — соблюдать аккуратность со специфичностью.

---

## 4. Сводная матрица «Можно / Нельзя»

| Приложение | Основной CSS | Можно оформить (KRP) | Нельзя / заморожено | Ключевая сложность |
|---|---|---|---|---|
| `casebook` | `casebook-realistic.css` + `detective-apps.css` | Бумага, шапка, сайдбар, лист заметки, инспектор, зацепки, доска выводов, кнопки/чипы/штампы, водяной знак | JSX/классы, `App.tsx`-оболочка, тексты, логика | Стили в двух файлах, общие классы, `!important`, мобильные переопределения |
| `case-board` | `case-board.css` | Тёмная палитра, шапка, карточки, булавки, нити, инструкция, пустое состояние | Геометрия сцены/SVG, `--case-board-rotation`, drag/keyboard-логика, классы тестов | Сдвиг геометрии карточек/нитей, `@media` вместо `@container`, тёмный фон + `filter` иконок |
| `case-dispatch` | `case-dispatch.css` + `detective-apps.css` | Рейка, бланк-документ, таблица, прогресс, штампы, подписи, панель действий с `data-risk` | Разметка/dl/таблица/progressbar, тексты `COPY`, `alt=""` и число `<img>` | Плотная документная вёрстка, узкие контейнеры 790/570, мобильные переопределения |
| `inbox` | `inbox-realistic.css` | Палитра (сливовая → зелёно-бумажная), рейл, сайдбар, лента, композер, быстрые запросы, вложения | Логика/классы/тексты; марка `opencase-mark.png` — только после согласования (тест!) | Много литералов (76 hex/42 rgba), 8 переменных, обширные мобильные блоки, тест на марку |
| `phone` | `phone-realistic.css` | **Ничего** (до отдельного решения) | Всё приложение и `incoming-phone` | Тесты читают точные строки CSS; `chrome: 'self'`; safe-area |
| `files` | `finder-realistic.css` + `detective-apps.css` | Палитра, тулбар, сайдбар, список, инспектор, превью-обёртки, панель команд | Логика, нативные media-контролы, HTML-фрагменты теста, общие `.detective-*` | 3 контейнерных порога, 15 `filter`-правил, много иконок |
| `web` | `safari-realistic.css` | Палитра, вкладка, тулбар, адресная строка, стартовая/поиск/статья, карточки результатов | Логика, `disabled`-кнопки, `aria-*`, тексты, 4 избранных, >10 иконок `alt=""` | Длинные тексты и минимум окна 450×280, 2 порога + мобильный блок, `*::before/after` |
| `evidence-rail` | `detective-apps.css` (секция) | Бумага/фон, заголовки, списки улик/вопросов, активные состояния, статусные точки, водяной знак | Разметка, `aria-*`, `data-status`, тексты, общие `.detective-*` | Нет своего CSS-файла; рядом спорный `.asset-viewer-dialog`; узкая ширина 280–390 px |

---

## 5. Технические риски и проверки

| Риск | Где проявляется | Меры |
|---|---|---|
| Задеть оболочку/спорные зоны | любые правки вне app-CSS | Белый список файлов (см. раздел 6); не менять `styles.css`, `desktop-shell.css`, `mobile-shell.css`, `App.tsx`, `DesktopShell.tsx`, `PhoneApp*`, `AssetViewerDialog*`, `settings/*` |
| Сломать тесты разметки | `InboxApp.test.tsx` (`opencase-mark.png`), `FilesApp.test.tsx` (HTML-фрагменты), `CaseDispatchApp.test.tsx` (`img`/`alt`), `CaseBoardApp.test.tsx` (классы), `PhoneApp.test.tsx` (строки CSS) | Сохранять классы/DOM/атрибуты; CSS-подход без TSX; запускать целевые тесты после каждого приложения |
| Потеря адаптации | `@container` и `.detective-mobile-shell`-блоки во всех светлых приложениях; `@media` в `case-board` | Не удалять существующие запросы; добавлять KRP-правила рядом; проверять ПК-окно (в т.ч. минимальные размеры), мобильную оболочку и промежуточные ширины |
| Сдвиг геометрии доски | `case-board` | Не менять `padding`/`border`/`min-*`/`transform` у `.case-board-frame`, `.case-board-stage`, `.case-board-scroll`; водяной знак — только фоном/псевдоэлементом с `z-index` ниже карточек и нитей |
| Некорректная тонировка иконок | все приложения (иконки — чёрные SVG `<img>` + `filter`) | Пересчитывать `filter`-цепочки; проверять на тёмных/светлых поверхностях; по возможности централизовать утилиты тонировки |
| Проблемы контраста и доступности | светлые/тёмные панели, статусы, disabled | Проверять контраст (≥4.5:1 текст), не кодировать статус только цветом, сохранять `:focus-visible`, `prefers-reduced-motion`, `forced-colors` |
| Конфликт специфичности/каскада | `casebook-realistic.css` (`!important`), `detective-apps.css`, `inbox-realistic.css` | Токены `--krp-*` — отдельным файлом, ограниченным корнями приложений; точечные селекторы с областью приложения; проверка в браузере |
| Водяной знак мешает контенту/скроллу | все приложения | `pointer-events: none`, низкая непрозрачность, не поверх медиа и текста, один на приложение, скрытие/уменьшение на узких ширинах |
| Публикация/базовый путь | `vite.config.ts` (`base: './'`) | Новые SVG-ассеты подключать через импорт/`url()` в CSS, чтобы Vite корректно переписывал пути для GitHub Pages |
| Известный сбой `npm run check` на Windows | `server/demo-host/vite-plugin.test.ts` (T-012) | Не связан с оформлением; для проверок использовать `npm run typecheck` + целевые тесты + `npm run dev`; вопрос T-012 остаётся на решении директора |

---

## 6. Файлы, которые потребуется изменить на следующем этапе (план; сейчас не изменяются)

**Новые файлы:**

- `src/shell/apps/krp-tokens.css` — токены `--krp-*`, ограниченные корнями приложений (без `PhoneApp`);
- `src/assets/krp/krp-mark.svg`, при необходимости `src/assets/krp/krp-watermark.svg` — оригинальный знак и водяной знак после утверждения эскиза.

**Изменяемые файлы (по одному приложению за подэтап, после одобрения):**

1. `src/shell/apps/shared.tsx` — импорт `krp-tokens.css` (и, при согласовании, необязательный декоративный слот знака в `AppScaffold`); логика не меняется.
2. `src/shell/apps/casebook-realistic.css`
3. `src/shell/apps/case-board.css`
4. `src/shell/apps/case-dispatch.css`
5. `src/shell/apps/inbox-realistic.css`
6. `src/shell/apps/finder-realistic.css`
7. `src/shell/apps/safari-realistic.css`
8. `src/shell/apps/detective-apps.css` — только общие `.detective-*`, `.affordance-*`, `.deduction-board*`, `.detective-asset*` и секция `.evidence-questions`; **не** `.asset-viewer-dialog`.

**Не изменяются:** `src/shell/apps/PhoneApp.tsx`, `src/shell/apps/phone-realistic.css`, `src/shell/apps/AssetViewerDialog.tsx`, `src/settings/*`, `src/shell/DesktopShell.tsx`, `src/shell/desktop-shell.css`, `src/shell/mobile-shell.css`, `src/styles.css`, `src/App.tsx`, `src/main.tsx`, `src/assets/shell/*`, `cases/*`, `examples/*`, `schema/*`, `scripts/*`, `server/*`, `skills/*`, `package.json`, `package-lock.json`, `.github/*`, все тесты (кроме отдельно согласованного изменения `InboxApp.test.tsx`, если будет разрешена замена марки OpenCase в `inbox`).

**Проверка после каждого подэтапа:** `npm run typecheck`; `npx vitest run src/shell/apps` (или `node_modules\.bin\vitest.cmd run ...`); целевые тесты конкретного приложения + `player-surface-contract.test.tsx`; запуск `npm run dev` и визуальная проверка в браузере на ПК и в мобильной эмуляции; сверка SHA-256 исходников с `C:\Users\asus\Documents\KRP_BACKUP\SOURCE_SHA256SUMS.txt` (кроме согласованно изменяемых файлов).

---

## 7. Открытые вопросы директору

1. **Спорные зоны (T-006):** подтвердить, что `PhoneApp`/`phone-realistic.css`, `SettingsWorkspace`, `AssetViewerDialog` (включая секцию `.asset-viewer-dialog` в `detective-apps.css`), `CaseOutcomeReport` и модальные окна остаются вне оформления на этапах 3–5.
2. **Марка OpenCase в `inbox`:** оставить `opencase-mark.png` без изменений (тогда знак КРП в `inbox` — только фоновый водяной знак и/или элементы шапки, без замены марки) или разрешить замену на знак КРП с изменением `InboxApp.tsx` и теста `InboxApp.test.tsx:68`.
3. **Логотип КРП:** утвердить стиль знака (направление A: печать + компактная монограмма + водяной знак) и разрешить на этапе 3 подготовку оригинальных SVG-ассетов; новых зависимостей/шрифтов не требуется.
4. **Пилот этапа 4:** какое приложение оформлять первым (рекомендация по концепции A: `casebook` или `case-dispatch` как наиболее близкие к выбранной эстетике; `evidence-rail` — как наименее рискованный по объёму).
5. **Интеграция токенов:** согласовать новый `krp-tokens.css` + импорт из `shared.tsx` (без изменения логики) либо иной способ.
6. **Известные ограничения среды (T-012, T-002/T-004, T-013)** остаются открытыми и не блокируют этап 2; на этапе 3 они также не требуют изменения исходников.
7. **Двухрежимная среда (уточнение 2026-12-16):** требуется решение директора о границах изменения замороженной оболочки для полноценного различия «рабочий стол ПК / телефонная среда» — варианты A–D в разделе 8.7; до решения оболочка, `App.tsx`, `types.ts`, `DesktopShell.tsx`, `desktop-shell.css`, `mobile-shell.css`, `phone` и спорные зоны T-006 не изменяются. Отдельного внимания требует отсутствие выделенной телефонной компоновки у `evidence-rail` и эвристичность автоматического переключения.

---

## 8. Двухрежимная концепция и аудит существующих механизмов (уточнение 2026-12-16)

Раздел добавлен по запросу директора перед проверкой этапа 3: зафиксировать уточнённую двухрежимную концепцию, проверить, что OpenCase уже реализует в ПК- и телефонном режимах, отделить существующие возможности от будущих требований и перечислить ограничения, мешающие полноценному различию сред. Аудит выполнен только чтением исходников; `src/**`, оболочка, приложения, тесты и зависимости не изменялись. Статус этапа 3 остаётся `ОЖИДАЕТ ПРОВЕРКИ`, этап 4 не начат.

### 8.1. Уточнённая концепция

КРП должна восприниматься как одна реальная система с двумя полноценными средами, а не как одна адаптивная страница:

- **Режим ПК — полноценный рабочий стол:** рабочий стол со значками, меню/панель запуска приложений, плавающие окна с управлением (перемещение, изменение размера, свёртывание/разворачивание/закрытие, фокус, порядок окон), док, возможность одновременно видеть и использовать окна/материалы нескольких приложений, панели и настройки. Ощущение настольной программы.
- **Режим телефона — полноценная телефонная среда:** статус-бар, домашний экран, сетка приложений, док, переключатель приложений, навигация «домой»/«закрыть», безопасные зоны, портретная/сенсорная компоновка, ощущение смартфонного приложения, а не сжатого рабочего стола.
- **Автоматическое переключение по устройству и размеру экрана** с сохранением единой системы: общие данные расследований, логика, доступы, локализация, визуальный стиль «Архивный бланк».
- **Граница текущего этапа:** прототип `design/krp-preview/` (этап 3) показывает только визуальное направление и адаптивность трёх приложений; он не подключён к OpenCase и не доказывает работу полноценного двухрежимного интерфейса. Полная проверка двухрежимности относится к будущим этапам внедрения.

### 8.2. Что OpenCase уже реализует: ПК-режим и телефонный режим

Проверено по `src/shell/DesktopShell.tsx`, `src/shell/desktop-shell.css`, `src/shell/mobile-shell.css`, `src/shell/types.ts`, `src/App.tsx`, `index.html`.

| Возможность | ПК-режим (существующая реализация) | Телефонный режим (существующая реализация) |
|---|---|---|
| Точка входа/ветка оболочки | `DesktopShell` рендерит `<main className="detective-desktop ...">` при `compact === false` | При `compact === true` рендерится `<main className="detective-mobile-shell ...">` |
| Верхняя системная область | Меню-бар `.detective-menubar`: кнопка-лаунчер бренда, заголовок активного приложения, кнопка настроек | Собственный `MobileStatusBar`: время, dynamic island, иконки сигнала/Wi‑Fi/батареи; ниже — шапка активного приложения с кнопками Home/Close |
| Запуск приложений | Меню приложений `.detective-app-menu` (список приложений с `startMenu !== false`, значки, бейджи) | Домашний экран `.detective-mobile-shell__home`: блок идентичности/бренда, кнопка запущенных приложений, до 3 недавних файлов, сетка приложений (`placement !== 'dock'`) с бейджами и иконкой настроек |
| Рабочий стол/иконки | Значки рабочего стола `.detective-desktop__items`: выбор кликом, открытие двойным кликом/Enter, точка «новый файл» | Домашний экран и сетка приложений/док вместо рабочего стола |
| Окна | Плавающие окна `role="dialog"`: строка заголовка, кнопки закрытия/свёртывания/разворачивания, перемещение мышью/клавиатурой, 8 маркеров изменения размера, двойной клик/Enter — развернуть, z-order/фокус, сохранение границ и режима | Отдельных плавающих окон нет: приложение открывается на весь экран в `.detective-mobile-shell__application` / `.detective-mobile-shell__app-layer[data-app-id]`; активен только слой активного приложения |
| Док/панель задач | Нижний док с иконками приложений, индикаторами запущенных/активных, увеличением при наведении/фокусе (`DOCK_MAGNIFICATION_RADIUS = 150`, `DOCK_MAXIMUM_SCALE = 1.52`) и сенсорным/уменьшенным fallback | Док с приложениями `placement: 'dock'` (обрезается до 4) и бейджами |
| Настройки | Панель/окно настроек с перемещением/изменением размера и `settingsWindowActions` | Отдельный экран настроек в телефонной оболочке |
| Многозадачность/переключение | Одновременно открытые окна, фокус, z-order, свёртывание, док | Переключатель приложений (`role="dialog"`, карточки запущенных приложений и настроек, закрытие приложения из карточки, Escape/Tab-trap, пустое состояние) |
| Собственная рамка приложения | Не предусмотрена: рамка/заголовок/иконка принадлежат оболочке | Есть `mobile.chrome: 'self'`: оболочка скрывает свой статус-бар/заголовок/индикатор и показывает плавающие Home/Close; используется только замороженным `phone` (`phone-realistic.css` использует `--mobile-safe-*`) |
| Безопасные зоны/жесты | Не применимо (мышь/клавиатура) | CSS-переменные `--mobile-safe-top/right/bottom/left` из `env(safe-area-inset-*)`, нижний индикатор Home; в `index.html` — `viewport-fit=cover`, `apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style=black-translucent` |
| Адаптивность самой оболочки | Сжатые ПК-правила при ≤1120/≤900/≤760 px, `(hover:none)`, `prefers-reduced-motion`, `forced-colors` | Отдельные правила при ≤350 px и для альбомной ориентации с грубым указателем и высотой ≤500 px, `prefers-reduced-motion` |

### 8.3. Автоматическое переключение

- В `src/shell/DesktopShell.tsx` объявлено: `MOBILE_SHELL_QUERY = '(max-width: 760px), ((pointer: coarse) and (max-height: 500px))'`.
- Хук `useCompactDesktop()` инициализируется из `window.matchMedia(MOBILE_SHELL_QUERY).matches`, подписывается на `change` (с fallback `addListener`/`removeListener`) и возвращает `compact`.
- Это единственный механизм переключения: **ручного переключателя «ПК/телефон» и сохранения пользовательского выбора в коде нет**. Узкое окно ПК шириной ≤760 px автоматически переходит в телефонную оболочку; телефон с грубым указателем и невысоким экраном (≤500 px по высоте) — тоже; крупный планшет с грубым указателем и высотой >500 px может остаться в ПК-оболочке; устройство без грубого указателя и шириной >760 px остаётся в ПК-режиме.
- Автоматика зависит от ширины/типа указателя/высоты, а не от намерения пользователя («хочу телефонную версию на ПК» / «хочу полный рабочий стол на планшете»), не различает портрет/ландшафт как самостоятельный выбор и не имеет настроек режима.

### 8.4. Общие данные и состояние

- Обе оболочки работают с одной моделью данных и общим состоянием раскладки (ключ `detective-desktop-layout/v1`): `layout.windows` используется и в ПК-ветке, и в телефонной (через `openApp`/`closeApp`). Приложения монтируются из одного массива `apps` в `App.tsx`; их содержимое, логика и данные не дублируются для ПК и телефона.
- В телефонной ветке есть локальное `mobileView` (`'home' | 'application' | 'settings' | 'switcher'`), начальное значение задаётся `mobileInitialView` (`"home"` в основном приложении `App.tsx:2001`, `"active-app"` в онбординге `App.tsx:2234`). Навигацией управляют `openMobileApp`, `closeMobileApp`, `returnToMobileHome`, `showMobileSwitcher`.
- В `ShellAppDefinition.mobile` (`src/shell/types.ts:90–95`) предусмотрены `placement?: 'home' | 'dock'`, `chrome?: 'system' | 'self'`, `order?: number`. Фактические значения в `App.tsx`: `casebook` — home/1; `case-board` — home/2; `case-dispatch` — home/3; `inbox` — dock/1; `phone` — dock/2 + `chrome: 'self'`; `files` — dock/3; `web` — dock/4; `evidence-rail` — home/4.

### 8.5. Матрица приложений: собственная телефонная компоновка или только адаптация

Термины: **выделенная телефонная компоновка** — в CSS приложения есть отдельный блок правил `.detective-mobile-shell ...` (и/или контейнерные правила), заметно перестраивающий интерфейс под телефонную оболочку; **только адаптация** — есть узкие/контейнерные правила, но нет полноценной телефонной перестройки; «заморожено» — изменение запрещено (T-006).

| Приложение | ПК-режим | Телефонная компоновка: механизм и объём | Оценка для двухрежимности |
|---|---|---|---|
| `casebook` | Трёхколоночный блокнот: индекс заметок, лист документа, инспектор/доска выводов | `casebook-realistic.css` (1008 строк): `@container (max-width:720px)`, `@container (max-width:350px)`, `@media (max-height:520px)`, `@media (pointer:coarse)`-совместимые правила; 37 строк с `.detective-mobile-shell` (строки ~789–989). По комментарию в CSS телефон превращает Notes в одно вертикально прокручиваемое приложение, а список заметок — в горизонтальную ленту-вкладки; на ПК остаётся трёхпанельный письменный стол | Выделенная телефонная компоновка есть; ПК и телефон действительно различаются по структуре |
| `case-board` | Пространственная доска с абсолютным позиционированием карточек, булавками и SVG-связями; окно 940×650 | `case-board.css` (737 строк): `@container`-запросов нет; есть `@media (max-width:900px)`, `@media (max-height:520px)`, `@media (pointer:coarse)`; 20 строк с `.detective-mobile-shell` (~607–704). По комментарию доска намеренно остаётся пространственным холстом шире экрана (рамка `760×520px`), сотрудник панорамирует пробковую доску; адаптируются панель инструментов/изменение размера | Не полноценная телефонная компоновка, а сохраняемый панорамируемый холст; для смартфона это осознанное решение, а не отдельный список/карточки; при доработке нужно решить, оставлять ли панораму или делать список/карточки |
| `case-dispatch` | Список действий/команд с параметрами, состояниями доступности и деталями | `case-dispatch.css` (1510 строк): 2 `@container` (790/570 px), 41 строка с `.detective-mobile-shell` (~1339–1500). Отдельный телефонный просмотр документа: боковая панель скрыта, лист с отступами, действия складываются под отчётом, одноколоночные метаданные/переписка/подписи, скрыта колонка таблицы, мобильная сетка подачи | Выделенная телефонная компоновка есть |
| `inbox` | Список каналов/писем, область чтения, вложения, быстрые ответы; окно 900×620 | `inbox-realistic.css` (1554 строк): `@container` 690/500 px, `@media (hover:none),(pointer:coarse)`, `@media (max-height:620px)`; 66 строк с `.detective-mobile-shell` (~1205–1509). Телефонный вариант: каналы — горизонтально прокручиваемый переключатель, рельсы/лид/инструменты скрыты, переписка занимает высоту, отдельные мобильные правила сообщений/поля ввода | Выделенная телефонная компоновка есть; марка OpenCase не заменяется (T-015) |
| `phone` (заморожено) | `right-dock`, окно 560×540, открыто и активно по умолчанию; собственная рамка телефона | `phone-realistic.css` (1858 строк): `container-type: inline-size`, только 5 строк с `.detective-mobile-shell`, использует `--mobile-safe-*`, `@container (max-width:340px)`, reduced-motion/forced-colors; `chrome: 'self'` — приложение само показывает статус-бар/вырез/домашние элементы | Полностью самостоятельная телефонная среда внутри приложения, но это замороженная зона (T-006); остальные приложения не могут использовать этот механизм без изменения оболочки/контракта |
| `files` | Finder: боковая панель папок, список/таблица файлов, инспектор; окно 920×620 | `finder-realistic.css` (1098 строк): 3 `@container` (880/650/430 px), `@media (max-height:520px)`; 37 строк с `.detective-mobile-shell` (~933–1083). Телефонный вариант: панели складываются, скрываются боковая панель/переключатель представления/поиск, команды — горизонтальной лентой, инспектор на всю ширину, сенсорные строки | Выделенная телефонная компоновка есть |
| `web` | Safari-подобное окно исследования: адресная строка, вкладки/история, страница; окно 960×640 | `safari-realistic.css` (769 строк): 2 `@container` (590/430 px), `@media (max-height:520px)`; 25 строк с `.detective-mobile-shell` (~651–762). Телефонный вариант: компактная адресная строка, скрыты вкладки/вперёд, iOS-размеры контролов, прокрутка во вьюпорте, одноколоночные подсказки/избранное/старт/поиск/статья | Выделенная телефонная компоновка есть |
| `evidence-rail` | Вертикальная/боковая лента улик и вопросов; окно 310×594, не закреплено в доке | Отдельного CSS-файла нет: используются общие секции `.evidence-questions`/`.evidence-rail`/`.question-rail` в `detective-apps.css` (1966 строк). Селекторов `.detective-mobile-shell` в `detective-apps.css` — 0; есть только общие `@media (max-width:620px)` и `@container (max-width:760px)`/`(max-width:540px)` (строки ~1917–1953) и общий `AppScaffold`/`CountBadge`/`EmptyState`/`AssetGlyph` | Собственной телефонной компоновки нет: только общая узкая адаптация; главный кандидат на доработку для полноценной двухрежимности |

### 8.6. Что уже есть и чего не хватает для полноценной разницы сред

**Уже реализовано в OpenCase (подтверждено исходниками):**

1. Две разные ветки оболочки с разной разметкой и стилями: ПК (`detective-desktop`, `DesktopShell.tsx`, `desktop-shell.css`) и телефон (`detective-mobile-shell`, `mobile-shell.css`).
2. Автоматическое переключение по `MOBILE_SHELL_QUERY` и реакция на изменение медиа-запроса.
3. Полноценный ПК-набор: меню приложений, значки рабочего стола, плавающие окна с перемещением/размером/свёртыванием/разворачиванием, z-order/фокус, док с увеличением, панель настроек, уведомления.
4. Телефонный набор: статус-бар, домашний экран, недавние файлы, сетка приложений, док, переключатель приложений, экран настроек, безопасные зоны, нижний индикатор Home.
5. Общая модель данных/раскладки и единый массив приложений для обеих оболочек; `mobile.placement/order` и `mobile.chrome: 'self'` в контракте.
6. Адаптивные правила приложений: у пяти из семи разрешённых приложений (`casebook`, `case-dispatch`, `inbox`, `files`, `web`) есть выраженные телефонные блоки `.detective-mobile-shell`; у `case-board` — панорамируемая доска с адаптацией панелей; у `evidence-rail` — только общие стили.

**Чего не хватает / что мешает полноценному различию (не выдавать за существующее):**

1. **Нет ручного переключения режима и пользовательского предпочтения** «ПК/телефон»; автоматика эвристическая (ширина ≤760 px или грубый указатель при высоте ≤500 px), не учитывает намерение, крупные планшеты и портрет/ландшафт как выбор.
2. **Нет общего контракта мобильной навигации/рамки для приложений.** `mobile.chrome: 'self'` реализован и используется только замороженным `phone`; остальные приложения получают только системные Home/Close/статус-бар оболочки. У них нет собственных нижних панелей вкладок, заголовков навигации, стеков переходов или жестов, независимых от оболочки; всё это либо отсутствует, либо должно добавляться внутрь приложения вручную и упирается в разметку/тесты.
3. **Телефонные компоновки неполны и неоднородны.** `evidence-rail` не имеет собственной телефонной компоновки; `case-board` намеренно остаётся панорамируемым холстом, а не мобильным списком; остальные используют громоздкие `.detective-mobile-shell`-переопределения в собственных CSS, зависящие от контекста оболочки и специфичности.
4. **Оболочка ПК сама адаптивна и при сужении превращается в телефон:** при ≤760 px ветка `desktop` заменяется на `compact`; отдельного «полного рабочего стола с прокруткой/панорамой» для узких окон нет.
5. **Часть различий ПК/телефон невозможна без изменения замороженных частей оболочки:** `DesktopShell.tsx`, `desktop-shell.css`, `mobile-shell.css`, `App.tsx`, `types.ts` (T-006). Например, добавление общего контракта мобильных панелей/режимов, ручного переключателя, новых правил автоматического выбора или отдельной телефонной точки монтирования требует правок именно этих файлов. Сейчас они не изменялись.
6. **Единый стиль «Архивный бланк» в двух средах не внедрён:** прототип этапа 3 изолирован и показывает только три приложения; реальные оболочки и приложения используют существующее оформление OpenCase. Вопросы T-006/T-015 остаются в силе.
7. **Нет проверенного двухрежимного поведения продукта:** прототип не содержит оболочки, окон, автоматического переключения и реальных данных; проверки на реальных устройствах/в других браузерах не выполнялись.

### 8.7. Варианты для полноценной двухрежимности (не реализованы; нужно решение директора)

Ниже — варианты изменения замороженных частей оболочки; **ни один не выбран и не применён**. По условию текущего задания оболочка, `App.tsx`, `types.ts`, `DesktopShell.tsx`, `desktop-shell.css`, `mobile-shell.css`, `phone`, существующие приложения и тесты не изменяются.

- **Вариант A. Расширить контракт мобильного режима в оболочке.** В `src/shell/types.ts` и `src/App.tsx` добавить метаданные приложения (например, `mobile.navigation: 'system' | 'tabs' | 'self'`, `mobile.fullscreen`, `mobile.gestures`), а в `DesktopShell.tsx`/`mobile-shell.css` — общие мобильные компоненты (панель вкладок, заголовок навигации, обработка жестов), которые оболочка предоставляет приложению. Даёт единый «смартфонный» опыт для всех приложений, но требует изменения замороженной оболочки и тестов.
- **Вариант B. Явный переключатель режима + сохранение предпочтения.** Добавить в оболочку/настройки ручной выбор «ПК/телефон», правило приоритета над автоматикой и хранение выбора; сохранить автоматику по устройству/размеру как значение по умолчанию. Требует изменения `DesktopShell.tsx`, настроек и, вероятно, `App.tsx`; сам по себе не решает проблему телефонных компоновок.
- **Вариант C. Только внутренние стили приложений, без изменения оболочки.** Довести телефонные компоновки всех семи разрешённых приложений (в первую очередь `evidence-rail`) в их CSS, используя существующие контейнерные/медийные запросы и текущие системные Home/Close/статус-бар. Минимальный риск для границ и тестов, но это улучшенная адаптация внутри существующей оболочки, а не полноценная отдельная телефонная среда (нет собственных панелей навигации/жестов и ручного выбора).
- **Вариант D. Отдельная телефонная точка монтирования/оболочка с общим хранилищем.** Развести ПК- и телефонный рантайм глубже текущей ветки `compact`: отдельные оболочки/маршруты с общими моделями, состоянием и сохранениями. Максимальная свобода, но наибольшая стоимость, риск для тестов и объём изменений замороженных зон.

**Рекомендация без принятия решения:** для полноценной концепции «полноценный ПК / полноценный телефон» минимально необходима комбинация A + B + C; начинать следует после отдельного разрешения директора и выбора пилотного приложения, не затрагивая `phone` и спорные зоны T-006/T-015 до их согласования. Если директор предпочтёт не трогать оболочку сейчас, доступен только вариант C (частичный результат).

### 8.8. Проверки аудита

- Аудит выполнен чтением исходников и сопоставлением CSS-селекторов/медиа- и контейнерных запросов; исходные файлы не изменялись.
- SHA-256 всех 332 исходных файлов OpenCase сверены с `C:\Users\asus\Documents\KRP_BACKUP\SOURCE_SHA256SUMS.txt`: **332/332 совпали, 0 изменённых, 0 отсутствующих** (см. отчёт в `KRP_PROJECT_NOTEBOOK.md`, раздел 4).
- Прототип `design/krp-preview/` и его файлы не изменялись; обновлены только `KRP_APPLICATION_MAP.md`, `KRP_DESIGN_SYSTEM.md` и `KRP_PROJECT_NOTEBOOK.md`.
- Выводы о возможностях оболочки и приложений относятся к зафиксированному коммиту `9a890ab2cbf26524925ee7aceb72bcf633593b65`; будущие изменения OpenCase не учитывались.

---

## 9. Реализация этапов 4–8 и результаты проверок (дополнение от 2026-12-17)

**Статус этапов 4–8:** `ОЖИДАЕТ ПРОВЕРКИ` (исполнитель не выставляет `ОДОБРЕНО`).  
**Статус этапа 9:** `ОЖИДАЕТ ПРОВЕРКИ` — публикация выполнена 2026-12-18: https://nilish33.github.io/opencase-karp/ (репозиторий `Nilish33/opencase-karp`, ветка `main`, GitHub Pages `main` / `(root)`; см. §9.6).

### 9.1. Общий итог

- «Архивный бланк» внедрён в семь разрешённых приложений: `casebook`, `case-board`, `case-dispatch`, `inbox`, `files`, `web`, `evidence-rail`.
- Создан `src/shell/apps/krp-tokens.css`; изменены `src/shell/apps/shared.tsx` и семь существующих CSS-файлов приложений. Исходная часть CSS-файлов сохранена, KRP-переопределения добавлены отдельными секциями в конец файлов с областью действия приложения.
- Логика, данные, команды, тексты, локализация `tr`/`en`, тесты, зависимости, лицензии и авторство не изменялись; приложения, сюжетные механики и зависимости не добавлялись.
- Замороженные зоны T-006 не изменялись: `PhoneApp`/`phone-realistic.css`/`incoming-phone`, `SettingsWorkspace.tsx`/`settings-workspace.css`, `AssetViewerDialog.tsx` и стили просмотрщика, `CaseOutcomeReport.tsx`, `AccessibleModal.tsx`, `BootScreen`/`OpeningDesktop`, `DesktopShell.tsx`, `desktop-shell.css`, `mobile-shell.css`, `styles.css`, `App.tsx` (заголовки/иконки/`windowClassName`), тесты. Секция `.asset-viewer-dialog` в `detective-apps.css` не переопределялась. Марка OpenCase в `inbox` не заменялась (T-015).
- В `shared.tsx` добавлены импорт токенов, импорт компактного SVG-знака и декоративный слот `<span className="krp-app-mark" aria-hidden="true">…</span>` в `AppScaffold` (+5 строк); тексты, заголовки и `aria-label` не менялись. Для Case Board оформлена существующая марка `.case-board-toolbar__mark` без изменения разметки.
- Водяной знак `design/krp-preview/krp-watermark.svg` подключён в трёх местах: лист Casebook, документ Case Dispatch, боковая панель Finder. Внешних изображений и CDN нет; SVG-ассеты этапа 3 не изменялись.

### 9.2. Статус по приложениям

| Приложение | Изменённый файл (строк / начало KRP-секции) | Статус | Фактически оформлено | Границы и ограничения |
|---|---|---|---|---|
| `casebook` | `casebook-realistic.css` (1 579 / 787) | `ОЖИДАЕТ ПРОВЕРКИ` | Палитра бумаги/чернил/латуни, шапка с компактным знаком, индекс, лист с водяным знаком, вкладки/редактор, контакты, выводы, кнопки/поля | Контейнерные и мобильные правила сохранены; JSX/логика не менялись |
| `case-board` | `case-board.css` (1 077 / 739) | `ОЖИДАЕТ ПРОВЕРКИ` | Тёмная палитра archival board, тулбар, счётчики, карточки, булавки, нити, выбранные состояния, подсказка, фокус, `forced-colors` | Геометрия сцены, абсолютное позиционирование, drag/keyboard-логика и панорамируемый холст не менялись |
| `case-dispatch` | `case-dispatch.css` (2 219 / 1 513) | `ОЖИДАЕТ ПРОВЕРКИ` | Бумажный канвас, рейка, шапка, документ с водяным знаком, таблица, прогресс, штампы, подписи, карточки операций/рисков | Контейнерные и мобильные правила сохранены; тексты/модели не менялись |
| `inbox` | `inbox-realistic.css` (2 105 / 1 557) | `ОЖИДАЕТ ПРОВЕРКИ` | Зелёно-бумажная палитра, топбар, рейл, сайдбар, каналы, сообщения, композер, быстрые запросы, вложения | Марка OpenCase сохранена (T-015); мобильные правила сохранены; логика не менялась |
| `files` | `finder-realistic.css` (1 565 / 1 100) | `ОЖИДАЕТ ПРОВЕРКИ` | Бумага/латунь, тулбар, сайдбар с водяным знаком, список, инспектор, рамки превью, тёмная полоса команд | Нативные `<audio controls>`/`<video controls>`/`<img>` и разметка не менялись; контейнерные правила сохранены |
| `web` | `safari-realistic.css` (1 218 / 772) | `ОЖИДАЕТ ПРОВЕРКИ` | Бумажные вкладки/инструменты, адресная строка, стартовая, подсказки, результаты, статья, пустое состояние, фокус, `forced-colors` | `disabled`-состояния, `aria-*`, тексты и существующие мобильные правила сохранены |
| `evidence-rail` и общие компоненты | `detective-apps.css` (2 485 / 1 968) | `ОЖИДАЕТ ПРОВЕРКИ` | Общие `.detective-app*`, шапка `AppScaffold`, `.krp-app-mark`, `.detective-*` элементы, полоса команд, секция `.evidence-questions` | Секция `.asset-viewer-dialog` не менялась; собственной телефонной компоновки у `evidence-rail` по-прежнему нет |

Новый `src/shell/apps/krp-tokens.css` (96 строк) объявляет токены только на корнях семи разрешённых приложений (`.casebook-app`, `.case-board-app`, `.case-dispatch-app`, `.inbox-workspace`, `.finder-app`, `.safari-app`, `.evidence-questions`), без `:root`. При `prefers-reduced-motion: reduce` KRP-длительности обнуляются. Все проверенные текстовые пары KRP-токенов дают контраст не ниже `4.5:1` (минимум `4.97:1` — `ink-muted` на `paper`). Клавиатурный фокус в приложении даёт `outline: 2px solid rgb(31, 61, 54)` со смещением `2px`.

### 9.3. Двухрежимность: что фактически сделано и чего нет

- Система автоматического переключения оболочки осталась исходной: `MOBILE_SHELL_QUERY = '(max-width: 760px), ((pointer: coarse) and (max-height: 500px))'` в `DesktopShell.tsx`; оболочка ПК и телефона не изменялась. `phone` остаётся замороженным и сохраняет исходное зелёное оформление.
- **Не реализованы:** ручной переключатель «ПК/телефон» и сохранение предпочтения, общий контракт мобильной навигации/рамки приложений, дополнительные мобильные панели/жесты, выделенная телефонная компоновка `evidence-rail`. Эти пункты требуют изменения замороженных файлов оболочки/`App.tsx`/`types.ts` или отдельного решения по T-006.
- **Варианты A–D из раздела 8.7 не выбраны и не применялись.** В рамках этапов 4–8 выполнена только безопасная CSS-адаптация внутри разрешённых приложений: палитра/типографика, видимый фокус, сенсорные цели, сохранение существующих `@container`/`@media`/`.detective-mobile-shell`-правил. Это не эквивалентно полноценной двухрежимной среде.
- Проверка в существующих оболочках: ПК `1680×1000`, компактная телефонная оболочка `390×844` и `360×800`; все семь приложений открываются, заполненное состояние проверено на ПК и телефоне (оба телефонных действия, три записи улик, все приложения), `bodyScrollW: 0`. `case-board` на телефоне по-прежнему панорамируемый холст; `evidence-rail` использует общую узкую адаптацию. Проверка выполнена в Chromium/Chrome; реальные устройства и другие браузеры не проверялись.
- В §8.6 п. 6 настоящего документа вывод «единый стиль не внедрён» относится к дате аудита 2026-12-16; после этапов 4–8 стиль внедрён в семь разрешённых приложений, но не в оболочку, `phone`, настройки и модальные/спорные зоны.

### 9.4. Проверки и целостность

| Проверка | Результат |
|---|---|
| `npm run typecheck` | Код `0`, ошибок нет |
| `npm run check` | Код `1` только из-за известного T-012 (`server/demo-host/vite-plugin.test.ts`, `EPERM` при `rename` на Windows): `Test Files 1 failed | 60 passed (61)`, `Tests 1 failed | 423 passed (424)`; тест не изменялся |
| `npm run content:check` | Код `0` |
| `npm run build` | Код `0`, `built in 2.27s`; предупреждение T-014 о чанках >500 кБ (`index-*.js` 608.56 кБ, `virtual-package-*.js` 358.79 кБ) |
| Браузерная проверка | Все семь приложений на ПК и в телефонной оболочке; видимых наложений/горизонтального переполнения в проверенных состояниях нет |
| Контраст и фокус | Текстовые пары ≥ `4.5:1` (минимум `4.97:1`); `focus-visible` `2px solid rgb(31, 61, 54)` |
| SHA-256 исходников против `KRP_BACKUP\SOURCE_SHA256SUMS.txt` | `total=332, ok=324, changed=8, missing=0`; изменены только `shared.tsx` и семь разрешённых CSS-файлов приложений; новый `krp-tokens.css` не входит в исходный манифест; замороженные зоны не изменены |
| Окружение | Dev-сервер остановлен; порт `4173` не прослушивается; процессов `node` проекта нет; временные скрипты/логи/скриншоты — вне проекта, в `C:\Users\asus\AppData\Local\Temp\opencode\` |

**SHA-256 изменённых/новых runtime-файлов:** `krp-tokens.css` — `DB8F79BD6EE66A921664433FFF19EE6D4925093D6AB6A0290EEBA1A142FF1EC8`; `shared.tsx` — `A805CB9260106E94F9490297543D25C529639CC2F7DCD92879350A7E362C8546`; `casebook-realistic.css` — `D05B313863C360B94F100CA3332FADA2CEA3C121E0B92CDEA29EC9E1FFB84E78`; `case-board.css` — `DD8BE9676056E2F4D731978A6EB3AAC64CF85F92947F5C9E903F7EAB1A61E33F`; `case-dispatch.css` — `4F52C9A92CA0C0C1DF0DB6123325875FB368A932516E13BE3228C64B3292D97C`; `detective-apps.css` — `231149C5DC4A80EC1CEB5973F1BD6CC7192EBB046A2C5E0D74D37D3B25D856D7`; `inbox-realistic.css` — `6058EE6D372B021268B8B86661E9147E016E604B4CE9314F1E9ED5368211A217`; `finder-realistic.css` — `68D34996F1980A316371970FC5AC65FD1C28C3387D90F8C96D7B71901FCA54D3`; `safari-realistic.css` — `ABBE537B4A9DEA0D9E0992675C5CDA95EB90B05D03ED192FB1C10740670EF785`.

### 9.5. Документация, руководства и открытые вопросы

- Обновлены `KRP_DESIGN_SYSTEM.md` (раздел 18 — интеграция и проверки; раздел 19 — история), `KRP_APPLICATION_MAP.md` (настоящий раздел 9) и `KRP_PROJECT_NOTEBOOK.md` (статусы этапов 4–8 `ОЖИДАЕТ ПРОВЕРКИ`, этап 9 `ОЖИДАЕТ ПРОВЕРКИ`, отчёт и хеши).
- Подготовлены руководства на русском: `C:\Users\asus\Documents\KRP\KRP_USER_GUIDE_RU.md` (для пользователя; без спойлеров) и `C:\Users\asus\Documents\KRP\KRP_ORGANIZER_GUIDE_RU.md` (для организатора; подсказки, полные маршруты, ловушки, итоги, FAQ). Оба руководства переписаны на этапе 10 под дело DH-01 и интерфейс на русском языке.
- Открыто и требует решения директора: T-006 (спорные зоны и двухрежимная оболочка), T-012 (Windows `EPERM` в `npm run check`), T-013 (уязвимости зависимостей/предупреждение `esbuild`), T-014 (предупреждение о размере чанков), T-002/T-004 (отсутствие `git`), T-008 (расхождение формулировок лицензии), T-015 (марка OpenCase в `inbox` — замена требует изменения TSX и теста).
- **Этап 9 (публикация) выполнен 2026-12-18 (историческая фиксация):** production-сборка `dist/` (93 файла) опубликована без изменений в `Nilish33/opencase-karp`, включены GitHub Pages (`main` / `(root)`), проверены ссылка и работоспособность прежней сборки (см. §9.6). После этапа 10 в локальном `dist/` собрана сборка с делом DH-01; она не публиковалась, и живой сайт по-прежнему отдаёт сборку этапа 9.

### 9.6. Публикация этапа 9 (2026-12-18; историческая фиксация)

- **Статус:** `ОЖИДАЕТ ПРОВЕРКИ` (исполнитель не выставляет `ОДОБРЕНО`).
- **Рабочая ссылка:** https://nilish33.github.io/opencase-karp/
- **Репозиторий:** https://github.com/Nilish33/opencase-karp (публичный), ветка `main`; GitHub Pages: `Deploy from a branch` → `main` / `(root)`.
- **Опубликовано (состав этапа 9):** только содержимое production-сборки `C:\Users\asus\Documents\KRP\dist` — 93 файла (~10,98 МБ): `index.html`, 79 файлов `assets/`, 13 файлов `generated/` (включая `generated/assets/son-prova/…png` и `generated/assets/yedi-dakika/…png`). Исходники OpenCase, тесты, зависимости, лицензии и настройки в репозиторий не загружались.
- **Коммиты этапа 9 (6):** `b651a2c` `Deploy OpenCase dist (root)`; `9128812` `Deploy OpenCase dist assets (1/2)`; `592ab1f` `Deploy OpenCase dist assets (2/2)`; `232265f` `Deploy OpenCase dist generated data`; `b717fd6` `Deploy OpenCase case asset (son-prova)`; `7f3e388` `Deploy OpenCase case asset (yedi-dakika)`.
- **Проверки:**

| Проверка | Метод | Результат |
|---|---|---|
| Целостность на GitHub | GitHub API `git/trees/main?recursive=1` против локального `dist/` (пути, размеры, SHA-1 git blob) | `local=93`, `remote=93`, `missing=0`, `mismatch=0`, `truncated=false` |
| Live-сайт | HTTP GET всех 93 URL `https://nilish33.github.io/opencase-karp/<path>` с побайтовым сравнением с `dist/` | `checked=93`, `ok=93`, `bad=0` (все `200`, содержимое идентично) |
| Браузерная проверка (этап 9) | Chromium (OpenCode Browser): открытие сайта, сетевой журнал, консоль, интерактивный сценарий | `index.html`, JS/CSS, шрифты, `generated/cases.json`, `generated/son-prova.en.public.json`, `generated/yedi-dakika.en.public.json`, `generated/son-prova.runtime.json` — `200`; Answer → Accept case → Case Notes «Final Rehearsal» работает |
| Ошибки в сети/консоли | Сетевой журнал и консоль Chromium | Только 2× `404 /favicon.ico` в корне домена `nilish33.github.io` (вне `dist/`, на работу не влияет); ошибок приложения нет |
| Лицензии и атрибуция | Сверка опубликованных файлов с локальной production-сборкой | Все 93 файла опубликованы без изменений; встроенные лицензионные комментарии и атрибуция сохранены; `LICENSE`/`README.md`/`package.json` не изменялись |

- **Изменённые документы этапа 9:** `KRP_PROJECT_NOTEBOOK.md`, `KRP_DESIGN_SYSTEM.md`, `KRP_APPLICATION_MAP.md` (статус, ссылка, отчёт, контрольные SHA-256). Исходники, `dist/` после сборки, руководства, `KRP_DESIGN_CONCEPT.md`, `design/**` и `opencode.json` не изменялись; посторонние файлы в корень проекта не добавлялись.
- **Примечание:** `favicon.ico` не входит в `dist/` и не добавлялся; `T-008` (расхождение формулировок лицензии) остаётся открытым для решения директора; для повторной публикации при обновлении `dist/` изменённые файлы потребуется загрузить в репозиторий заново (в среде нет `git`/`gh`, публикация выполнена через веб-интерфейс GitHub).
