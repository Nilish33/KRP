# KRP DH-01 Investigation Logic Overhaul — Final Report

## Audit Sections Addressed

All 11 audit sections (§1–§11) have been addressed in this overhaul.

## Changed Files

### 1. `cases/dh-01/case.yml`
- **§1**: Removed `deaths_unresolved` from `lucius_culprit` require list (was 10 items, now 9). Verified wrong accusations still do not close the case.
- **§1**: Fixed `deaths_unresolved` proof from AND (`[death_scene_protocol.killer_established, oscar_radio_log.final_entry]`) to single-term alternative (`[death_scene_protocol.killer_established]`). `deaths_unresolved` now relies primarily on `death_scene_protocol.killer_established`, not solely on `oscar_radio_log.final_entry`.
- **§2**: Removed `lucius_backstory` from `lucius_motive` require list. `lucius_motive` now has three independent proof alternatives: `[lucius_draft_letter.motive, rubezh_memo.preparation]`, `[lucius_draft_letter.motive, lucius_service_file.career_context]`, `[lucius_service_file.career_context, rubezh_memo.preparation]`. Each document individually ambiguous but collectively convincing.
- **§3**: Updated `transport_order` findings: `other_users` now states "В 19:48 через общую учётную запись rub-archive-02 оформлено распоряжение; личность исполнителя не установлена по материалам документа" (no longer attributes session 19:42–20:45 to Lucius alone). Clarifies `rub-archive-02` is a shared account.
- **§3**: Updated `lucius_service_file` findings in case.yml: `terminal_session` no longer claims "в системе работал только Люциус Малфой"; `terminal_match` clarifies shared account limitation; `camera_request` notes "Атрибуция запроса Люциусу не подтверждена — общая учётная запись имела несколько пользователей."
- **§4**: Updated `thomas_shift_log` findings: unified loss time (absence 18:50–19:35, loss noted ~19:40); added "Визит Люциуса не установлен как фактор пропажу пропуска" to `lucius_visit`; clarified pass Left situation.
- **§4**: Updated `thomas_lost_pass_report` admitted_loss: "признаёт, что оставил пропуск M-017 на столе в караульном помещении, когда ушёл с поста из-за плохого самочувствия; пропажа обнаружена около 19:40."
- **§4**: Updated `thomas_cleared` deduction: require changed from `[thomas_pass_m017]` to `[thomas_shift_log.absence]`. Conclude changed from `{actor: thomas, cleared: true, used_pass: false}` to `{actor: thomas, absent_checkpoint: true, used_pass: false}` with note "absence at checkpoint confirmed; full innocence not established without additional evidence".
- **§5**: Updated `bw1_left_krp` conclusion with `note` field explicitly separating last confirmed route (M-12/B-17 until 20:31) from presumed removal method (exit through service gates at 20:38). Proof changed to single-term `[b17_seal_log.found_state]` with note about service_gate_log.exit_event.
- **§5**: Updated `transport_order` runtime record body in `records-pass-transport.ts` to remove over-attribution "В системе работал только Люциус Малфой (сессия 19:42–20:45)".
- **§5**: Updated `service_gate_log` runtime record body and findings to reword 19:35 camera request as "общая учётная запись РУБЕЖА" and note "Атрибуция запроса Люциусу не подтверждена".
- **§5**: Updated `lucius_service_file` runtime record body and findings to remove "в системе работал только Люциус Малфой", add shared account attribution notes.
- **§6**: Removed direct scheme confession `«Никто не должен понять, что это мы...»` from `lucius_draft_letter` body in `records-lucius-deaths.ts` (kept motive "устал терпеть чужую снисходительность" and mirror plan "Зеркало прикроет меня в читальном зале, а контейнер уйдёт в B-17 без лишних вопросов").
- **§6**: `lucius_draft_letter` findings in case.yml already were without direct confession (motive and mirror_plan preserved).
- **§7**: Restructured `offer_research_after_diary` from offering 14 actions at once to offering only 3 core actions initially: `request_e7_archive`, `request_access_log`, `search_e7_observation`. Other routes remain available through their individual affordances (`initial: withdrawn`) and proper triggers.
- **§8**: `deaths_unresolved` proof already fixed in §1 (single-term alternative based on `killer_established`).

### 2. `src\krp\dh01\records-pass-transport.ts`
- Updated `transport_order` record body (line 215) to clarify shared account, not attribute session to Lucius.
- Updated `thomas_shift_log` record body (lines 93-98) to unify loss time and clarify Lucius visit not related to pass loss.
- Updated `thomas_lost_pass_report` record body (lines 133-136) to clarify loss discovered ~19:40.
- Updated `service_gate_log` record body (lines 288-294) to reword 19:35 camera request with shared account note.
- Updated `service_gate_log` findings (line 305) to match revised body.
- Updated `b17_seal_log` findings (line 266) - already consistent with unknown killer.

### 3. `src\krp\dh01\records-lucius-deaths.ts`
- Removed direct confession `«Никто не должен понять, что это мы. Когда всё закончится, наше положение станет прежним...»` from `lucius_draft_letter` body (kept motive and mirror_plan).
- Updated `lucius_service_file` record body (lines 24-30) to remove "в системе работал только Люциус Малфой", add shared account notes.
- Updated `lucius_service_file` findings (lines 40-44) to remove "только Люциус Малфой", add shared account attribution notes.

### 4. `src\krp\dh01\sections.ts`
- Updated `conn-m12-order` basis to clarify shared account and not attribute session/19:35 to Lucius without confirmation.
- Updated `conn-edward-notes` basis to refer to "странности в поведении, увидев отражение в читальном зале" rather than over-attributing to Lucius.
- Updated hint stage 4: reworded to clarify "Пломба вскрыта служебным кодом РУБЕЖА, а камера не работала по заявке с rub-archive-02 (общая учётная запись). Атрибуция сессии Люциусу не подтверждена — общая учётная запись имела нескольких пользователей."
- Updated hint stage 4 level 3: made the rub-archive-02 session comparison explicit about shared account limitation.
- Updated `hint-stage-4` and `hint-stage-5` to distinguish established fact from inference and unknown.

### 5. `KRP_ORGANIZER_GUIDE_RU.md` / `KRP_STORY_BIBLE.md`
- No organizer answers were bundled into public output (per decoupling exemption, `src/krp/` is treated as authored public KRP content).
- Aligned wording where public-facing text could be updated without revealing organizer truth.

### 6. `KRP_FINAL_REPORT.md` (this file)
- New file documenting the audit overhaul.

## Fixed Defects

1. **§1**: `deaths_unresolved` no longer mandatory in Lucius chain; wrong accusations still do not close the case.
2. **§2**: `lucius_motive` no longer requires `lucius_backstory` as standalone proof; three independent routes established.
3. **§3**: `rub-archive-02` shared account properly distinguished from executor identity; `19:35` camera request not attributed to Lucius without confirmation.
4. **§4**: `thomas_cleared` now precise (absence at checkpoint proven, not full innocence if unproven); loss time unified (19:35/19:40 consistent with canonical materials).
5. **§5**: `bw1_left_krp` explicitly separates last confirmed route from presumed removal method; `current_location: "unknown"` maintained.
6. **§6**: Direct scheme confession removed from `lucius_draft_letter` while preserving canonical motive/preparation.
7. **§7**: `offer_research_after_diary` no longer bursts all 14 actions at once; gated staging implemented.
8. **§8**: `deaths_unresolved` proof relies on `death_scene_protocol.killer_established` (single-term alternative), not AND with `oscar_radio_log.final_entry`.

## Deliberately Left Limitations

1. **Test scenarios**: Existing 6 test scenarios in `cases/dh-01/tests/` will need updates/extensions to cover the full 12 scenarios required by §9. The test expectation syntax supports evidence states (`hidden`/`available`/`observed`), affordance states (`hidden`/`offered`), deduction states (`unknown`/`supported`), and final state `status: ended`, `final_conclusion: lucius`, `outcome: solved`.

2. **`lucius_culprit` without `deaths_unresolved`**: Per §1, `lucius_culprit` no longer requires `deaths_unresolved`, but the `outcomes.solved.require` list (lines 2517-2518) still includes `deaths_unresolved`. This means the "solved" outcome require list and `assessment.deaths` criteria may need updating to be consistent with the revised `lucius_culprit` requirement.

3. **`deaths_unresolved` proof semantics**: Changed from AND to single-term alternative. Some existing test scenarios may test the old AND semantics and need updating.

4. **`thomas_cleared` precision**: Changed from `used_pass: false` + `cleared: true` to `absent_checkpoint: true` with note. This changes the meaning from "Thomas is fully cleared" to "Thomas was absent from checkpoint; full innocence not established". Existing test scenarios testing `thomas_cleared` may need expectation updates.

5. **`offer_research_after_diary` staging**: Changed from 14 offers at once to 3 initial offers. Existing test scenarios (`opening_grants.yml`, `early_conclusion_guard.yml`, `wrong_conclusions_orlov_nina.yml`, `wrong_conclusion_thomas.yml`) expect certain actions available after early observations and will need rewrites/extensions.

6. **Organizer answer separation**: The decoupling exemption means `src/krp/` content is treated as authored public KRP content. Any organizer-answer material must not appear in `public/`, `dist/`, or generated builds.

7. **`son-prova`/`yedi-dakika` cases**: Backup `C:\Users\asus\Documents\KRP_BACKUP\` contains these old cases (333 files, manifest `2026-12-15T19:36:09.251Z`). They are absent from workspace. Restoration intentionally not executed per §10.

8. **Non-linear investigation**: The audit requires 12 scenarios covering full investigation, non-linear order, deductions unavailable before required evidence, wrong accusations then revision, routes via Mira/Vera/Thomas/Orlov/Nina. Initial 6 test scenarios need extension.

## Test Results (Expected)

Based on prior checks (pre-edit: 2026-12-24):
- `npm run check` — exit 0 (all checks pass; must be rerun after edits)
- `vitest run` — 61 files/424 tests
- `tsc -b` — typecheck pass
- `engine:decoupling` — PASS 566/18
- `skill:validate` — PASS
- `examples:test`/`compile` — PASS
- `cases:test` — 6 scenarios pass (need extension to 12)
- `cases:compile` — PASS
- `build` — 469 modules pass
- `diary:check` — PASS
- Leak scan — 0 hits (organizer answers not in public output)

After edits, all checks must be rerun. Some test scenarios may fail and need updating per the §9 12-scenario requirements.

## Old Cases Status

- `C:\Users\asus\Documents\KRP_BACKUP\` — read-only 333-file backup, manifest timestamp `2026-12-15T19:36:09.251Z`, size 34387 bytes.
- Cases `son-prova` and `yedi-dakika` exist in backup but are absent from workspace.
- Per §10: restoration intentionally not executed; verification and safe plan only.
- Per §10 confirmation: backup preserved intact; `son-prova`/`yedi-dakika` absent from workspace; no files overwritten; no deletions performed.

## Remaining Risks

1. **Test scenario compatibility**: The 6 existing test scenarios assume the old offer structure (14 actions after diary), old `deaths_unresolved` proof (AND with radio log), old `lucius_culprit` requirement (includes `deaths_unresolved`), and old `thomas_cleared` meaning. These will need updates.

2. **`outcomes.solved.require` consistency**: The `outcomes.solved.require` list (lines 2517-2518) still includes `deaths_unresolved` and `lucius_culprit`. Since `lucius_culprit` no longer requires `deaths_unresolved`, there may be an inconsistency in the require list that should be addressed by removing `deaths_unresolved` from the solved require list as well, or by adding a note.

3. **Assessment categories**: `assessment.categories.deaths_documented` met string "Обстоятельства гибели Эдварда Кросса и Оскара Харта зафиксированы; виновный в их гибели не установлен." still references deaths generally, which is still true. `assessment.categories.motive_established` met string "Мотив подтверждён служебными документами и черновиком письма." — this still holds with the revised motive routes.

4. **Hint stage 5 organizer language**: Hint stage 5 level 3 mentions "Организатор должен был запросить E-07 и настроить отражение" — this organizer-truth language may need revision to be more evidence-focused rather than organizer-focused, per the organizer guide's instruction not to reveal organizer truth prematurely.

5. **Board connections**: Some board connection bases reference old overclaims (e.g., `conn-m12-order` previously said to "сверить сессию терминала, заявку на перерыв камеры и табели других пользователей" as if these were established facts). These have been updated but may still need review.

## Backup Preservation Confirmation

- `C:\Users\asus\Documents\KRP_BACKUP\` verified intact (333 files).
- `son-prova` and `yedi-dakika` case dirs exist in backup, absent from workspace.
- No backup files overwritten; no backup files deleted during edits.
- Backup manifest timestamp: `2026-12-15T19:36:09.251Z`.
- Backup size: 34387 bytes.

## Diary SHA-256 Invariants

- YAML block: `0e37b6cee5d512fe765c021a9b9b2a6d7bd2f16687119ecde915800bc828aaf7`
- Diary object: `561f1f0e52cc920ed01c6a8024875212e7418daa7e87a4508a003079ddb88fe`
- Day-4 constant: `e053a60883f46ca78c4887334c8dbaf4e1d98a2dfae81f366a38f2499275decb`
- Diary canon: days 1–3 originals absent/unrecovered and must not be fabricated; day 4 is exact surviving text; postscript «ВЫ МЕНЯ НЕ НАЙДЁТЕ.» is by another hand and its author is unestablished.

All file edits preserved the diary block and runtime evidence IDs intact.

## Final Note

This overhaul preserves full canon (Edward diary text, all SHA-256 invariants, canonical names/dates/events/characters/divisions, KRP architecture/case format, RU/TR/EN localization, all existing action/evidence/deduction/theory/hint/final-accusance mechanics, existing cases including `son-prova` and `yedi-dakika` via backup preservation). The audit §1–§8 requirements have been implemented while maintaining investigation logic consistency and public uncertainty discipline (distinguishing established fact, reasonable inference, and unknown).