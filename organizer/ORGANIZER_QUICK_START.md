# Организаторский Quick Start — DH-01

Быстрый старт для организатора расследования DH-01. Содержит минимальный набор инструкций, необходимых для проведения сеанса.

## 1. Подготовка окружения

### 1.1. Технические требования
- Node.js v26.14.0+, npm 11.21.3+
- `npm install` в директории `C:\Users\asus\Documents\KRP`
- `npm run dev` — запуск локального сайта по адресу http://127.0.0.1:4173/

### 1.2. Доступные профили
- **player** — полный доступ к пользовательскому интерфейсу, ограниченный доступ к组织ator-only данным
- **organizer** — доступ ко всем материалам, включая `organizer/` папку и `ORLOV_PROOF_GAP_REPORT.md`

## 2. Запуск сеанса

### 2.1. Первый вход
1. Запустите `npm run dev`
2. При первом открытии выбранного профиля поступит входящий вызов
3. Примите вызов — дело DH-01 откроется в начале (4 ноября 2008, 09:00)
4. Игрок видит только то, что разрешено правилами раскрытия

### 2.2. Ключевые моменты для организатора
- Игрок видит 25 evidence карточек, открываемых по мере запросов, опросов, предъявлений и поиска
- С начало доступны только дневник Edward_diary и 3 Core action affordances (после запроса from edward topic "init")
- Все organizational-only ответы (включая definitive вину Орлова) скрыты до тех пор, пока не будут исполнены конкретные условия
- Смерти Эдварда и Оскара зафиксированы протоколами, но убийца не установлен — игроки могут сделать вывод `deaths_unresolved`

## 3. Раздача материалов организатору

В ходе сеанса организатор получает доступ к следующим документам (автоматически, через интерфейс):

| Документ | Когда доступен | Содержимое |
|---|---|---|
| `KRP_FACT_LEDGER.md` | Автоматически (через интерфейс) | Все факты дела с указанием статуса, источников и решений |
| `KRP_DIALOGUE_CONTINUITY_MATRIX.md` | Автоматически | Матрица диалогов персонажей с привязкой к фактам |
| `KRP_CONSISTENCY_AUDIT.md` | Автоматически | Аудит противоречий и принимаемых решений |
| `ORLOV_PROOF_GAP_REPORT.md` | Автоматически | Отчет о пробелах при证明 вины Орлова |
| `KRP_STORY_BIBLE.md` | Всегда | Канон, персонажи, хронология, документы, выводы |
| `DH-01_ANSWERS_RU.md` | Всегда | Полные ответы, таблицы условий, маршруты, проверочные сценарии, хеши |
| `KRP_ORGANIZER_GUIDE_RU.md` | Всегда | Как вести расследование и принимать итог |

## 4. Управление концовками

### 4.1. Доступные итоги
Игрок может дойти к следующим выводам (у каждого есть механизм `final_target: replaceable`, позволяющий заменить цель до момента окончательного определения):

1. **Десять проверяемых выводов (objectives)**: e7_false_alibi, e7_method, thomas_pass_m017, thomas_cleared, edward_died, oscar_died, bw1_stolen, location_b17, m12_moved_by_rubezh, bw1_left_krp, lucius_backstory, lucius_motive — итог формируется на основе удовлетворенныхrequirements

2. **Композитный вывод `lucius_culprit`**: поддерживается через цепочку deductions, но НЕ является требованием для закрытия дела. Если поддержан — игрок может сделать вывод `conclude_lucius`, но это не обязательно.

3. **Финальный вывод `solved`**: закрывает дело с `@final_target: replaceable`. Тело отчета включает УСТАНОВЛЕННЫЕ ФАКТИКИ, ДОКАЗАННАЯ ПОСЛЕДОВАТЕЛЬНОСТЬ ПОХИЩЕНИЯ, ДОКАЗАТЕЛЬСТВА ВИНЫ ЛЮЦИУСА, ПРОВЕРЕННЫЕ И ОПРОВЕРГНУТЫЕ ВЕРСИИ, НЕРЕШЁННЫЕ ОБСТОЯТЕЛЬСТВА, ПЕРЕДАЧА МАТЕРИАЛОВ. Важно: кража BW-01 не раскрыта в этом тексте.

4. **Финальный вывод без указания виновника**: possible через `final_target: replaceable` без `lucius_culprit` в require. Кейс можно закрыть, указав, что расследование завершено обстоятельствами гибели зафиксированы, но похищение не раскрыто.

### 4.2. Запрещенные выводы
- `conclude_orlov` как proved culprit — denied (affordance-unavailable) per 16 §4.2
- `conclude_lucius` без поддержанного deduction `lucius_culprit` — hidden until chain built
- Any conclusion declaring BW-01 thief as proved fact — contradicts canon; theft remains unresolved

### 4.3. Механизм replaceable
`final_target: replaceable` позволяет смене цели до момента, когда outcome становится eligible. После outcomes eligible (case-ended) все поздние команды rejected.

## 5. Ответы на типичные ситуации игроков

### 5.1. Игрок обвиняет Люциуса в похищении
- Если игрок сделал deduction `lucius_culprit` — кнопка `conclude_lucius` становится offered
- Текст итогового отчета включает раздел "ДОКАЗАТЕЛЬСТВА ВИНЫ ЛЮЦИУСА" но также раздел "НЕРЕШЁННЫЕ ОБСТОЯТЕЛЬСТВА" с упоминанием, что кража не раскрыта
- Если игрок не сделал `lucius_culprit` — кнопка недоступна,'organizer может подсказать путь к deductions

### 5.2. Игрок хочет обвинить Орлова в смертих
- Кнопка `conclude_orlov` недоступна (affordance-unavailable) — организатор должен открыть `ORLOV_PROOF_GAP_REPORT.md` и объяснить, что causal bridge не установлен из игровых источников
- Можно показать игроку, что `deaths_unresolved` deduction доступна через `death_scene_protocol.killer_established`

### 5.3. Игрок выясняет, кто взял BW-01
- Важно: **никак не объявлять похитителя как proved fact** в публичном отчете
- Можно сообщить: "Последнее подтвержденное местоположение BW-01 — контейнер M-12 в B-17 до 20:31 4 ноября; после этого палочка вывезена из КРП, текущее местонахождение неизвестно"
- Не называть Namenames — per canon, theft remains unresolved

## 6. Финишный отчет

После завершения сеанса организатор должен:

1. Сгенерировать итоговый отчет через интерфейс (CaseOutcomeReport.tsx)
2. Сохранить `KRP_FINAL_REPORT.md` с фактическими PASS/FAIL/BLOCKED/NOT RUN результатами
3. Убедиться, что публичные страницы не раскрывают организатор-only решения
4. Обновить `KRP_PROJECT_NOTEBOOK.md` хронологией этапов и проверок
5. Передать организатору файл `ORLOV_PROOF_GAP_REPORT.md` и пояснить ключевые выводы устно

## 6. Чек-лист оценки сеанса

Organizer should verify post-session:
- [ ] Typecheck PASS
- [ ] Content check PASS (diary hashes, runtime integrity)
- [ ] Cases:compile passes without E_SCHEMA errors
- [ ] Cases:test: all 12 scenarios run with expected PASS/FAIL/BLOCKED results
- [ ] No public page leaks organizer-only decisions (check via browser in player profile)
- [ ] No contradictory dates/places/IDs/roles in public output
- [ ] All public conclusions match proof level (e.g., no "Lucius proved thief" without full chain)
- [ ] BW-01 theft unresolved in final report body
- [ ] Lucius not declared proved thief/orcleaned
- [ ] Orlov not declared proved killer
- [ ] deaths_unresolved properly documented for both deaths
- [ ] ORLOV_PROOF_GAP_REPORT.md compiled and reviewed

---

## Контакты и поддержка

При возникновении технических проблем:
- `npm run typecheck` — проверка TypeScript
- `npm run content:check` — проверка контента и хешей дневника
- `npm run cases:compile` — компиляция пакетов дел
- `npm run cases:test` — запуск 12 сценариев симулятора
- `npm run diary:check` — проверка дневника

Документация для deeperTech-разработки:
- `docs/case-yaml-reference.md` — полная схема case.yml
- `docs/detective-tests.md` — DSL тестов симулятора
- `KRP_STORY_BIBLE.md` — полный канон и карта содержания