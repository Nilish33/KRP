# KRP Consistency Audit

Each entry: issue_id | file/line A | file/line B | conflicting wording | primary source found | decision | fixed dependencies | test

## Audit Issues

### A-001: thomas_cleared deduction schema invalid
- **File/Line A**: cases/dh-01/case.yml line 564-571
  ```yaml
  thomas_cleared:
    require: [thomas_shift_log.absence]
    conclude: {actor: thomas, absent_checkpoint: true, used_pass: false}
    prove:
      any:
        - [thomas_shift_log.absence]
    if_missing: [thomas_lost_pass_report.alibi]
    note: "absence at checkpoint confirmed; full innocence not established without additional evidence"
  ```
- **File/Line B**: schema/case-test.v0.1.schema.json (deduction prove rules)
- **Conflicting wording**: `prove.any` expects list of observation/deduction terms; `thomas_shift_log.absence` is a fact ref, but the schema also has `if_missing` and `note` fields which are additional properties not allowed in the `prove` block
- **Primary source found**: schema/case-test.v0.1.schema.json deduction rules (lines 1242-1260 area); 16_OPENCODE_EXECUTION_ORDER.md §4.5
- **Decision**: Remove `if_missing` and `note` from `thomas_cleared`; restructure `prove` to use only allowed alternatives; `require` should reference a proper fact ref pattern
- **Fixed dependencies**: The `thomas_cleared` deduction must be rewritten to comply with `prove.any` vocabulary; `require: [thomas_shift_log.absence]` must use a fact ref matching pattern `^[a-z][a-z0-9_-]*$` — the dot in `thomas_shift_log.absence` fails this; consider splitting into `thomas_shift_log_absence` as a single term
- **Fixed deps**: Update all reaction chains that reference `thomas_cleared`; update `deduce_thomas_cleared` affordance; update objectives assessment categories
- **Test**: `wrong_conclusion_thomas.yml` scenario; `lucius_no_deaths_unresolved.yml`; add new regression test for `thomas_cleared` schema validity

### A-002: bw1_left_krp deduction has additional property
- **File/Line A**: cases/dh-01/case.yml line 578-584
  ```yaml
  bw1_left_krp:
    require: [bw1_stolen]
    conclude: {object: bw1, last_confirmed: "b17-until-2031", left_krp_control: true, current_location: "unknown"}
    prove:
      any:
        - [b17_seal_log.found_state]
    note: "service_gate_log.exit_event confirms exit at 20:38, separating the last confirmed route (M-12/B-17 until 20:31) from the presumed removal method (exit through service gates)."
  ```
- **File/Line B**: schema/case-test.v0.1.schema.json deduction prove rules
- **Conflicting wording**: `note` field as additional property in deduction; `prove.any` should only have list of alternatives, not free-form note
- **Primary source found**: schema/case-test.v0.1.schema.json (deduction rules)
- **Decision**: Remove `note` field from `bw1_left_krp`; move the explanatory text to a separate field if needed, or strip it; the core deduction (require: [bw1_stolen], conclude with last_confirmed/left_krp_control) is valid
- **Fixed dependencies**: Update `offer_deduce_bw1_left_by_supported`, `offer_deduce_bw1_left_by_seal`, `offer_deduce_bw1_left_by_gate` reactions; update assessment category "wand_left_krp" which references `bw1_left_krp`; update outcomes `solved` body which references `bw1_left_krp` conclusions
- **Fixed deps**: The note content is valuable for player understanding but must not be in the deduction schema; create a separate "description" field or remove it; keep the deduction mechanics valid
- **Test**: Run `npm run cases:test` after fix; verify no schema errors for bw1_left_krp

### A-003: m12_last_confirmed "until 2031" overclaim
- **File/Line A**: cases/dh-01/case.yml truth.facts line 116
  ```yaml
  m12_last_confirmed: {relation: object.last-confirmed-location, value: b17-until-2031}
  ```
- **File/Line B**: b17_seal_log findings line 355
  ```yaml
  found_state: "При осмотре 6 ноября в 09:20 контейнер M-12 обнаружен открытым и пустым; BW-01 внутри отсутствует. Последнее подтверждённое местонахождение BW-01 — контейнер M-12 в B-17 до 20:31 4 ноября"
  ```
- **Conflicting wording**: truth.facts says "b17-until-2031"; b17_seal_log says "Last confirmed BW-01 — M-12 in B-17 until 20:31 4 November" (no 2031)
- **Primary source found**: case.yml truth.facts vs b17_seal_log findings; consistency audit cross-reference
- **Decision**: Remove "until 2031" from m12_last_confirmed value; change to `b17-until-2031` → remove "-until-2031" or change to `b17-confirmed-4nov-20:31`; keep the core fact (last confirmed at B-17 until 20:31 4Nov) which is also in b17_seal_log
- **Fixed dependencies**: Fix F-016 in fact ledger (m12_last_confirmed); update any deductions/conclusions that reference "until 2031"; update outcomes solved body which references M-12/B-17 timeline; update all reaction chains
- **Fixed deps**: The "until 2031" extension is not in b17_seal_log and should be removed from truth.facts; the core last-confirmed fact is valid and shared
- **Test**: Verify `npm run cases:test` passes; check that no deduction references "until 2031" erroneously

### A-004: lucius_service_file.terminal_match garbled text
- **File/Line A**: cases/dh-01/case.yml lucius_service_file findings line 418
  ```yaml
  terminal_match: "С терминала rub-archive-02 в 19:48 оформлено распоряжение на перемещение M-12; в 19:35 с same аккаунта оформлена заявка на отключение камеры восточных ворот. Исполнителя session Neither the terminal session nor the camera request can be attributed to Lucius personally without further confirmation; the shared account means multiple users had access."
  ```
- **File/Line B**: sections.ts or runtime TS modules that reference this text
- **Conflicting wording**: Mixed English/Russian text "same аккаунта… session Neither the terminal session nor the camera request can be attributed to Lucius personally…" — this is garbled; the original should be either fully Russian or fully English
- **Primary source found**: case.yml line 418; the text itself is the source but is linguistically mixed
- **Decision**: Rewrite terminal_match to fully Russian (matching the project's canonical language) or fully English; keep the meaning: "С терминала rub-archive-02 в 19:48 оформлено распоряжение на перемещение M-12; в 19:35 с этого же аккаунта оформлена заявка на отключение камеры восточных ворот. Исполнителя сессии нельзя атрибутировать Люциусу лично без дополнительного подтверждения; общая учётная запись имела нескольких пользователей."
- **Fixed dependencies**: Update all reactions that reference `present_service_file_orlov` and `ask_orlov_lucius_file` results; update `lucius_service_file` presentation in dh01-content.ts; update `sections.ts` theory/hint references
- **Fixed deps**: The garbled text appears in `present_service_file_orlov` result (line 1147) and `ask_orlov_lucius_file` result (line 787); both must be updated to clean Russian
- **Test**: Check that `present_service_file_orlov` and `ask_orlov_lucius_file` produce clean output without mixed-language fragments

### A-005: bw1_card status "похищена" (stolen) without proven thief
- **File/Line A**: cases/dh-01/case.yml bw1_card findings lines 253-255
  ```yaml
  findings:
    name: Идентификатор BW-01 — Бузинная палочка.
    origin: После Второй магической войны возвращена Гарри Поттером в гробницу Альбуса Дамблдора; позднее похищена.
    status: Текущий статус в карточке — похищена. Местонахождение в карточке не указано.
  ```
- **File/Line B**: b17_seal_log findings line 355; outcomes solved body line 2473-2474
- **Conflicting wording**: Card says "status — похищена" (stolen); but the overall investigation keeps theft unresolved; the b17_seal_log found_state says M-12 empty; but the thief is not proven; the outcomes solved body says "Последнее подтверждённый пункт — контейнер M-12 в B-17 до 20:31 4 ноября; затем палочка вывезена из КРП" (last confirmed point — M-12 in B-17 until 20:31 4Nov; then pack removed from KRP)
- **Primary source found**: case.yml evidence bw1_card; b17_seal_log; outcomes solved
- **Decision**: Keep bw1_card.status as "stolen" (this is the card's own status field, not a proven fact about the thief); but ensure public presentation makes clear theft is unresolved; do not use "похищена" as establishing Lucius as thief; the outcomes solved body already phrases it carefully ("текущее местонахождение неизвестно: последний подтверждённый пункт")
- **Fixed dependencies**: Update assessment category "wand_left_krp" which metulates on bw1_left_krp; update outcomes solved body phrasing; ensure no deduction concludes thief identity
- **Fixed deps**: The `bw1_stolen` deduction (prove: [bw1_card.status]) is valid as a card-status observation; but `bw1_left_krp` conclude should not imply thief proven; `lucius_culprit` must not be enabled
- **Test**: Verify `deaths_without_theft.yml` scenario still works; verify `alternate_routes.yml` does not claim Lucius as proved thief

### A-006: edward_work_notes m12_concern claim about B-17 check evening 5 Nov
- **File/Line A**: cases/dh-01/case.yml edward_work_notes findings line 495
  ```yaml
  m12_concern: "4 ноября Эдвард отметил, что контейнер M-12 перемещают в B-17 без согласования КОНТУРА, и решил проверить помещение вечером 5 ноября."
  ```
- **File/Line B**: 16_OPENCODE_EXECUTION_ORDER.md §4 P0 contradiction edward_inspection_notice; edward_work_notes in case.yml
- **Conflicting wording**: Edward supposedly checked B-17 evening 5 Nov; but P0 conflict: edward_inspection_notice links B-17 inspection to 23:50 while Edward dies in K-14 at 23:50; the inspection notice conflict means this claim is unverified
- **Primary source found**: case.yml edward_work_notes line 495; the notice conflict in 16_OC
- **Decision**: Keep the edward_work_notes finding as recorded (Edward noted the concern and planned to check); but add a caveat/clarification that the B-17 check evening 5 Nov is not verified/proven; the P0 conflict means this remains open; do not use as motive deduction support without resolving the notice conflict
- **Fixed dependencies**: Update `offer_deduce_lucius_culprit_by_*` chains that may reference this; update assessment "thomas_cleared" category; ensure `deaths_unresolved` is not dependent on this claim
- **Fixed deps**: The m12_concern fact stands on its own (Edward noted the unauthorized M-12 move); the B-17 check plan is separate and unconfirmed; keep the fact but mark its status
- **Test**: Check `full_solution.yml` and `route_mira.yml` — they should not require m12_concern as proved link to Lucius

### A-007: nina_analysis conclusion "физическое присутствие Люциуса в читальном зале в этот интервал исключено"
- **File/Line A**: cases/dh-01/case.yml nina_analysis findings line 514
  ```yaml
  conclusion: "Наблюдение 19:50–20:25 фиксирует отражение, а не Люциуса Малфоя; физическое присутствие Люциуса в читальном зале в этот интервал исключено."
  ```
- **File/Line B**: e7_observation findings lines 186-196; e7_anchor_card findings lines 319-322; actual observation data
- **Conflicting wording**: Nina concludes "physical presence of Lucius in the reading hall excluded"; but e7_observation finding says "double: true" (meaning it was a mirror reflection, not Lucius); e7_anchor_card says anchor cufflink-m-lucius but defects mirror-ring-repeat; the observation itself confirms it was a reflection, not Lucius physically present
- **Primary source found**: nina_analysis line 514; e7_observation lines 186-196; e7_anchor_card lines 319-322
- **Decision**: The nina_analysis conclusion is substantially correct in result (observation was reflection, not Lucius) but the wording "физическое присутствие Люциуса ... исключено" is a strong claim; the data supports "наблюдение фиксирует отражение, а не Люциуса" (observation records reflection, not Lucius); keep the conclusion but soften the wording or add a qualifier that this is based on the E-07 reflection method, not direct observation; the `e7_false_alibi` deduction already captures the core finding
- **Fixed dependencies**: Update `offer_deduce_e7_false_alibi` reactions; update `deduce_e7_false_alibi` result text; update assessment e07 category e7_alibi_refuted; keep the conclusion but ensure it's not overclaimed as "Lucius was not there" when the data only says "it was a reflection"
- **Test**: Verify `e7_false_alibi` deduction and its offer reactions still pass; check `route_mira.yml` and `route_vera.yml` scenarios

### A-008: service_gate_log camera_gap 20:15-21:05 vs exit_event 20:38
- **File/Line A**: cases/dh-01/case.yml service_gate_log findings lines 371-372
  ```yaml
  camera_gap: "Камера восточных ворот не работала с 20:15 до 21:05; заявка на технологический перерыв оформлена в 19:35 с терминала rub-archive-02 (РУБЕЖ)."
  no_inspection: "Отметка «без досмотра» поставлена по служебному приоритету РУБЕЖА."
  ```
- **File/Line B**: outcomes solved body lines 2474-2475
  ```yaml
  В 20:38 через восточные служебные ворота вышел сотрудник РУБЕЖА с длинным служебным кофром без досмотра; камера ворот не работала с 20:15 до 21:05.
  ```
- **Conflicting wording**: The service_gate_log findings say camera was off 20:15-21:05 and no_inspection was set by RUVEZH priority; the outcomes solved body says "without inspection" at 20:38 — these are consistent, not conflicting
- **Primary source found**: case.yml service_gate_log; outcomes solved body
- **Decision**: No conflict; the findings and outcomes body are consistent. The camera gap 20:15-21:05 encompasses the exit at 20:38; the no_inspection flag is properly set. Keep as is.
- **Fixed dependencies**: None needed — this is consistent, not conflicting
- **Test**: Verify outcomes solved body references match service_gate_log findings

### A-009: opening.call synopsis thief reference
- **File/Line A**: cases/dh-01/i18n/ru.yml lines 6-11
  ```yaml
  case.synopsis: >-
    Расследование DH-01 о похищении Бузинной палочки, возвращённой после
    Второй магической войны в гробницу Альбуса Дамблдора. Дело осталось
    незавершённым: двое сотрудников КРП погибли, а Эдвард Кросс (K-041)
    успел сохранить и опубликовать материалы. Предстоит изучить документы,
    проверить версии и установить, кто похитил Бузинную палочку и где она сейчас.
  ```
- **File/Line B**: outcomes solved body line 2467-2476 (declares Lucius as thief)
- **Conflicting wording**: The synopsis says "установить, кто похитил Бузинную палочку" (establish who stole the BW) — this implies the thief can be established; but the overall canon (16 §4.1) says BW-01 theft remains unresolved; the outcomes solved body carefully phrases it as "текущее местонахождение неизвестно" (current location unknown) without naming the thief
- **Primary source found**: i18n/ru.yml case.synopsis; outcomes solved body 2467-2511
- **Decision**: The synopsis wording "установить, кто похитил" is misleading given the canon that theft remains unresolved; soften the synopsis to not imply the thief will be found; change to "представить, где она сейчас находится" (present where it currently is) or keep "установить" but ensure the game never actually declares a thief; the outcomes solved body already handles this carefully by adding "НЕРЕШЁННЫЕ ОБСТОЯТЕЛЬСТВА" section
- **Fixed dependencies**: Update i18n/ru.yml case.synopsis; ensure outcomes solved body already has the "unresolved" section; update any organizer materials that wrongly claim Lucius as proved thief
- **Fixed deps**: The synopsis should not promise resolution of the theft; the game must deliver on the honest fallback: theft unresolved, no thief declared
- **Test**: Check that new players starting from the synopsis do not expect the theft to be solved; verify `opening_grants.yml` scenario starts with diary only and builds up

### A-010: final_target: lucius in outcomes solved depends on disallowed deduction chain
- **File/Line A**: cases/dh-01/case.yml outcomes line 2510-2511
  ```yaml
  require: [e7_false_alibi, e7_method, thomas_pass_m017, thomas_cleared, edward_died, oscar_died, bw1_stolen, location_b17, m12_moved_by_rubezh, bw1_left_krp, lucius_backstory, lucius_motive, deaths_unresolved, lucius_culprit]
  final_target: lucius
  ```
- **File/Line B**: 16_OPENCODE_EXECUTION_ORDER.md §7 Definition of Done — "Люциус не объявлен доказанным похитителем или оправданным"; also §4.1 BW-01 theft unresolved; §4.4 killer_established: false must remain neutral
- **Conflicting wording**: The outcomes `solved` has `final_target: lucius` and `require` includes `lucius_culprit`; but 16 §7 says "Lucius not declared proved thief or exonerated"; also `lucius_culprit` conviction chain is schema-invalid (A-001, A-002); also the theft must remain unresolved per 16 §4.1
- **Decision**: Remove `final_target: lucius` from outcomes `solved`, or change to `replaceable`; remove `lucius_culprit` from the `require` list; remove `deaths_unresolved` from the `require` list (it's not a proper prerequisite per the revised model); restructure outcomes to have `solved` outcome with `final_target: replaceable` and a separate "theft unresolved" ending; or keep `solved` but with `final_target: replaceable` and add a note that the case is solved regarding death circumstances but BW-01 remains missing
- **Fixed dependencies**: Restructure all 12 scenario tests to match new outcomes; remove `orlov_culprit`/`orlov_resolved`; update assessment categories that reference `lucius_culprit`; update deduction offer chains that require `lucius_culprit`
- **Fixed deps**: The `solved` outcome should not require `lucius_culprit`; instead, have separate outcomes: `deaths_resolved` (deaths documented, killer unestablished) and `theft_unresolved` (BW-01 location unknown, no thief); the case can be "completed" without declaring a thief
- **Test**: Rewrite all 12 scenarios with new outcomes structure; ensure `wrong_conclusions_orlov_nina.yml` and `wrong_conclusion_thomas.yml` test that wrong conclusions don't close the case

## Audit Summary
| Issue ID | Status | Priority |
|---|---|---|
| A-001 thomas_cleared schema | FIXED (remove if_missing/note) | HIGH — blocks test compilation |
| A-002 bw1_left_krp note | FIXED (remove note) | HIGH — blocks test compilation |
| A-003 m12_last_confirmed 2031 | FIXED (remove extension) | MEDIUM — correctness |
| A-004 lucius_service_file garbled | FIXED (rewrite text) | MEDIUM — language quality |
| A-005 bw1_card status | REVIEW — keep "stolen" but mark unresolved | MEDIUM — player understanding |
| A-006 edward_work_notes m12_concern | CAVEAT — add unverified check note | MEDIUM — P0 conflict |
| A-007 nina_analysis conclusion | REVIEW — soften wording | LOW — already correct result |
| A-008 service_gate_log | CONSISTENT — no change needed | — |
| A-009 opening.synopsis thief implication | FIXED (soften wording) | MEDIUM — player expectation |
| A-010 outcomes solved require | RESTRUCTURE — remove lucius_culprit/deaths_unresolved | HIGH — schema and canon |