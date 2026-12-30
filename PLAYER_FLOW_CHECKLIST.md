# Player Flow Checklist — DH-01

Checklist of verifiable user routes and states during the DH-01 investigation. Each item can be checked (PASS/FAIL/NOT RUN) during or after gameplay.

## 1. Начало расследования (Day 0)

- [ ] Игра начинается с входящего вызова от Миры Соколовой
- [ ] Открыт только Личный дневник Эдварда Кросса (edward_diary) — другие карточки скрыты
- [ ] Доступны 3 core affordances после инициации:
  - [ ] request_e7_archive (Запросить карточку E-07 из архива)
  - [ ] request_access_log (Запросить журнал доступа M-017)
  - [ ] search_e7_observation (Поиск по запросу «E-07 отражение»)
- [ ] Все остальные карточки, запросы, интервью — скрыты (status: hidden)

## 2. Маршрут через E-07 и архив (Mira/Vera route)

- [ ] Запрошена карточка E-07 из архива (topic: e7-archive)
- [ ] Зарегистрирован запрос e7_requested (emit от affordance)
- [ ] Предъявлен запрос Вере (present_e7_request_vera) — Вера подтверждает выдачу в 19:00 без второй подписи
- [ ] Запрошен протокол выдачи (topic: e7-issue) — emit e7_issue_found
- [ ] Предъявлен протокол Вере (present_issue_vera) — Вера подтверждает свою подпись absent,second_signature absent
- [ ] Получен доступ к архивной карточке E-07 (e7_archive: available)
- [ ] Запрошена карточка настройки E-07 (topic: e7-anchor) — emit e7_anchor_found
- [ ] Предъявлена карточка Насти (present_e7_observation_nina) — Наста подтверждает отражение в 19:50–20:25
- [ ] Запрошена аналитическая справка Нины (topic: e7-analysis) — emit nina_analysis_found
- [ ] Установлено ложное алиби Люциуса (deduce_e7_false_alibi) — observation double confirmed
- [ ] Установлен способ создания отражения (deduce_e7_method) — anchor cufflink-m-lucius, window_limit 35 min

## 3. Маршрут через журнал доступа и Томаса (Thomas route)

- [ ] Запрошен журнал доступа M-017 (topic: access-log) — emit access_log_delivered
- [ ] Предъявлен journal Томасу (present_access_log_thomas) — Томас видит запись 19:10, маску не носил
- [ ] Журнал дежурств Томаса observed (thomas_shift_log)
- [ ] Выдвинуто доказательство о прокуре Томаса (deduce_thomas_pass_m017) — pass belongs to Thomas, journal only records pass number
- [ ] Выдвинуто доказательство о чистоте Томаса (deduce_thomas_cleared) — absence at checkpoint confirmed, used_pass: false
  - [ ] Requires: thomas_shift_log_absence (Tomas was absent 18:50-19:35 due to poor health)
- [ ] Thomas NOT marked as accused (thomas_accused not marked) per assessment no_false_accusation

## 4. Маршрут черезBW-01 и контейнер M-12

- [ ] Доступна карточка BW-01 (bw1_card) — status: stolen (но thief NOT proved)
- [ ] Установлено перемещение M-12 в B-17 (deduce_location_b17) — M-12 last confirmed at B-17 until 20:31 4 ноября
- [ ] Установлено, что пломба вскрыта кодом РУБЕЖА (b17_seal_log) — seal_applied 20:16, seal_opened_at 20:31
- [ ] Установлено, что BW-01 absent from tomb after 20:31 (deduce_bw1_left_krp) — last_confirmed b17-until-2031/left_krp_control true
  - [ ] Note: theft unresolved — current_location: unknown; не называть похитителя
- [ ] Выход через восточные ворота зафиксирован (service_gate_log) — exit_event 20:38, badge rubezh-service-no-id, camera_gap 20:15-21:05, no_inspection true

## 5. Маршрут через смерти Эдварда и Оскара

- [ ] Запрошен протокол гибели Эдварда (topic: death-scene) — emit edward_deaths_found
- [ ] Запрошен протокол гибели Оскара (topic: death-scene) — emit oscar_deaths_found
- [ ] Установлено, что杀手 не установлен (deaths_unresolved) — via death_scene_protocol.killer_established: false
- [ ] Официальная причина обеих смертей — ava-da-kedavra (confirmed by protocols)
- [ ] Игрок не может сделать вывод `orlov_culprit` — affordance denied per 16 §4.2
- [ ] Киллер estates remain open — players can deduce deaths_unresolved but not killer identity

## 6. Дедиктивная цепочка contre Lucius

- [ ] Выдвинуто ложное алиби через E-07 (deduce_e7_false_alibi) — в зале был двойник
- [ ] Выдвинут способ отражения через E-07 (deduce_e7_method) — отложенный запуск, якорь-запонка
- [ ] Выдвинуто принадлежность пропуска M-017 Томасу (deduce_thomas_pass_m017)
- [ ] Выдвинута чистота Томаса (deduce_thomas_cleared) — absence at checkpoint, not full innocence
- [ ] Выдвинута мотивация Люциуса (deduce_lucius_motive) — 3 независимых маршрута: черновик письма, rubezh_memo, service_file career
- [ ] Выдвинуто предыдущее поведение Люциуса (deduce_lucius_backstory) — Azkaban, provided_allies_info, later_recruitment
- [ ] Выдвинуто местоположение контейнера (deduce_location_b17) — M-12 last confirmed B-17 until 20:31
- [ ] Выдвинуто, что BW-01 quitté контроль (deduce_bw1_left_krp) — after 20:31, current_location unknown
- [ ] ALL 9 require elements for lucius_culprit supported (but NOT mandatory for case close):
  1. e7_false_alibi ✅
  2. e7_method ✅
  3. thomas_pass_m017 ✅
  4. thomas_cleared ✅
  5. lucius_backstory ✅
  6. lucius_motive ✅
  7. location_b17 ✅
  7. m12_moved_by_rubezh ✅
  8. bw1_left_krp ✅
  9. deaths_unresolved ❌ (not required per §1, but can be supported independently)

- [ ] Кнопка `conclude_lucius` становится offered после поддержки deduction `lucius_culprit`
- [ ] При заключении `conclude_lucius`: финальный отчет включает раздел "ДОКАЗАТЕЛЬСТВА ВИНЫ ЛЮЦИУСА" и "НЕРЕШЁННЫЕ ОБСТОЯТЕЛЬСТВА" с упоминанием, что кража не раскрыта
- [ ] Если `lucius_culprit` не поддержан — кнопка `conclude_lucius` скрыта

## 7. Ошибочные выводы и ревизия

- [ ] Premature conclusion against Thomas Ren — accepted as replaceable hypothesis, case stays open
- [ ] Premature conclusion against Orlov — denied (affordance-unavailable); organizer should reference ORLOV_PROOF_GAP_REPORT.md
- [ ] Premature conclusion against Nina — denied (affordance-unavailable); stays as working hypothesis
- [ ] Premature conclusion against Lucius — hidden until `lucius_culprit` supported
- [ ] After correct Lucius conclusion — wrong conclusions (Orlov, Nina, Thomas) are denied; case stays solved with `final_target: replaceable`

## 8. Финальный отчет — что должен содержать

- [ ] УСТАНОВЛЕННЫЕ ФАКТИКИ: 7 установленных фактов (E-07 request/issue, deaths, M-12/B-17 timeline, BW-01 status, death scenes)
- [ ] ДОКАЗАННАЯ ПОСЛЕДОВАТЕЛЬНОСТЬ ПОХИЩЕНИЯ: sequência demonstrating events 1Nov→4Nov evening→6Nov morning, with Edward death 23:50, Oscar death 23:55
- [ ] ДОКАЗАТЕЛЬСТВА ВИНЫ ЛЮЦИУСА: если lucius_culpritsupported — включает разделы по E-07, M-017, M-12/B-17, motive; НЕ включает имя как established thief beyond reasonable deduction
- [ ] ПРОВЕРЕННЫЕ И ОПРОВЕРГНУТЫЕ ВЕРСИИ: Thomas (guilty of dereliction but not theft), Edward (gained materials, not thief), Vera (protocol violation but no involvement in theft), Mira (latency but no access), random E-07/slab theories
- [ ] НЕРЕШЁННЫЕ ОБСТОЯТЕЛЬСТВА: Killer of both deaths unestablished; BW-01 current_location unknown; no thief declared
- [ ] ПЕРЕДАЧА МАТЕРИАЛОВ: выделены материалы DH-02 для дальнейшей работы (установить кто убил Эдварда и Оскара, кто оставил приписку в дневнике, где сейчас Бузинная палочка); note: Ор ответственность Орлова за смерти проверяется отдельно по причинным цепочкам

## 9. Чек-лист завершения сеанса игроком

- [ ] Все желаемые deductions поддержаны или отказаны с понятной причиной
- [ ] Ключевые знания получены (E-07 mechanism, Thomas pass, BW-01 status, death circumstances)
- [ ] Финальный вывод выбран (solved или continuing with unresolved status)
- [ ] Публичный отчет не содержит органистерских ответов (похититель, убийца) без доказательной базы
- [ ] Никаких противоречий в датах/местах/ID в отчете
- [ ] Dnevnik hashes match expected values (diary:check PASS)

---
**Важно помнить:**
- Кража BW-01 не раскрыта — похититель не назван
- Люциус Малфой не объявлен доказанным похитителем
- Орлов не объявлен убийцей смертьх
- Смерти документированы, но виновен не установлен (deaths_unresolved)
- Все выводы должны соответствовать уровню доказанности из evidence