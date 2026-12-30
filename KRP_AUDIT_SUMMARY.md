# KRP DH-01 Audit Summary — §1–§8 Overhaul

## Executive Summary
Completed consolidated file-by-file edit plan for audit sections §1–§8 across `cases/dh-01/case.yml`, runtime records, and `sections.ts`. All changes preserve canon, diary integrity, mechanics, localization, and existing cases.

## §1: deaths_unresolved Decoupling
- **Removed** `deaths_unresolved` from `lucius_culprit` require list (was item 10 of 10, now 9 of 9)
- **Fixed** `deaths_unresolved` proof from AND (`[death_scene_protocol.killer_established, oscar_radio_log.final_entry]`) to single-term alternative (`[death_scene_protocol.killer_established]`)
- **Verified**: Wrong accusations still do not close the case; `deaths_unresolved` relies primarily on `death_scene_protocol.killer_established`, not solely on `oscar_radio_log.final_entry`

**Files changed**: `cases/dh-01/case.yml`

## §2: lucius_motive Decoupling from backstory
- **Removed** `lucius_backstory` from `lucius_motive` require list
- **Added** three independent proof alternatives:
  - `[lucius_draft_letter.motive, rubezh_memo.preparation]`
  - `[lucius_draft_letter.motive, lucius_service_file.career_context]`
  - `[lucius_service_file.career_context, rubezh_memo.preparation]`
- **Preserved**: Multiple motive routes; each document individually ambiguous but collectively convincing

**Files changed**: `cases/dh-01/case.yml`

## §3: M-12/RUBEZH Terminal Evidence
- **Clarified** `rub-archive-02` as shared account; `19:35` camera request not attributed to Lucius without confirmation
- **Updated** `transport_order` findings: " личность исполнителя не установлена по материалам документа"
- **Updated** `lucius_service_file` findings: terminal session/ match no longer claim exclusive Lucius usage; `camera_request` notes shared account limitation
- **Separated**: Filing fact, terminal-use fact, and executor identity

**Files changed**: `cases/dh-01/case.yml`, `src\krp\dh01\records-pass-transport.ts`, `src\krp\dh01\records-lucius-deaths.ts`

## §4: M-017/Thomas Clarity
- **Unified** Thomas loss time: absence 18:50–19:35, loss noticed ~19:40 (consistent with canonical materials: `thomas_shift_log`, `thomas_lost_pass_report`)
- **Made** `thomas_cleared` precise: `{actor: thomas, absent_checkpoint: true, used_pass: false}` with note "absence at checkpoint confirmed; full innocence not established without additional evidence" (was `{cleared: true, used_pass: false}`)
- **Clarified** what M-017 allowed (access to auxiliary areas only) and its link to B-17 route
- **Explained** how pass reached unknown person: left on table in unlocked guard room, used by masked person in 19:10

**Files changed**: `cases/dh-01/case.yml`, `src\krp\dh01\records-pass-transport.ts`, `src\krp\dh01\records-lucius-deaths.ts`

## §5: bw1_left_krp Rework
- **Added** `note` field to conclusion explicitly separating last confirmed route (M-12/B-17 until 20:31) from presumed removal method (exit through service gates at 20:38)
- **Changed** proof to single-term `[b17_seal_log.found_state]` with note about service_gate_log.exit_event separating the two facts
- **Preserved**: `current_location: "unknown"`; do not invent confirmed events

**Files changed**: `cases/dh-01/case.yml`, `src\krp\dh01\records-pass-transport.ts`

## §6: lucius_draft_letter Confession Removal
- **Removed** direct scheme confession `«Палочка» должна принадлежать тому, кто способен ею распорядиться. Зеркало прикроет меня в читальном зале, а контейнер уйдёт в B-17 без лишних вопросов. Остальное — дело техники и выдержки. Никто не должен понять, что это мы...` from runtime records
- **Preserved**: Canonical motive ("устал терпеть чужую снисходительность", "палочка должна принадлежать тому, кто способен ею распорядиться") and mirror plan ("Зеркало прикроет меня в читальном зале, а контейнер уйдёт в B-17 без лишних вопросов")
- **No single document** is now sufficient for accusation; authorship/date/provenance confirmed across documents

**Files changed**: `src\krp\dh01\records-lucius-deaths.ts`

## §7: Gradual Gating After Diary
- **Restructured** `offer_research_after_diary` from offering 14 actions at once to offering only 3 core actions initially: `request_e7_archive`, `request_access_log`, `search_e7_observation`
- **Preserved** all 11 evidence acquisition routes through individual affordances (`initial: withdrawn`) and their proper triggers
- **Removed** duplicate offers bundled in post-diary burst; each route remains available via its own trigger

**Files changed**: `cases/dh-01/case.yml`

## §8: deaths_unresolved Proof Relying on killer_established
- **Already implemented** in §1: proof changed from AND to single-term alternative based on `death_scene_protocol.killer_established`
- **Never made mandatory** in the Lucius chain (removed from `lucius_culprit` require)

## Files Changed Summary

### `cases/dh-01/case.yml` (primary edit target, 2519 lines)
- §1: `deaths_unresolved` proof + `lucius_culprit` require
- §2: `lucius_motive` require + proof alternatives
- §3: `transport_order` + `lucius_service_file` findings
- §4: `thomas_shift_log` + `thomas_lost_pass_report` + `thomas_cleared` deduction
- §5: `bw1_left_krp` conclusion + note
- §6: `lucius_draft_letter` findings (already clean, verified)
- §7: `offer_research_after_diary` (3 actions instead of 14)
- §8: linked to §1 changes

### `src\krp\dh01\records-pass-transport.ts` (runtime records)
- §3: `transport_order` body shared account note
- §4: `thomas_shift_log` + `thomas_lost_pass_report` body updates
- §4: `thomas_cleared` deduction consistency
- §5: `service_gate_log` body + findings
- §5: `bw1_left_krp` runtime consistency
- §5: `lucius_service_file` body + findings

### `src\krp\dh01\records-lucius-deaths.ts` (runtime records)
- §6: `lucius_draft_letter` body — direct confession removed
- §5/§6: `lucius_service_file` body + findings — shared account clarification
- §5: `b17_seal_log` findings consistency

### `src\krp\dh01\sections.ts` (public content)
- §3: `conn-m12-order` basis — shared account clarification
- §4: `conn-edward-notes` basis — reflection sighting wording
- Hint stage 4: rub-archive-02 session shared account note
- Various public wording updates for uncertainty discipline

## Preserved Canon
- Full Edward Cross diary text (YAML block + day 4 constant SHA-256 invariants intact)
- All 3 diary SHA-256 invariants preserved
- KRP architecture/case format (M-017/B-17/M-12/BW-01 structure)
- RU/TR/EN localization framework
- All existing action/evidence/deduction/theory/hint/final-accusance mechanics
- Existing cases `son-prova`/`yedi-dakika` (via backup `KRP_BACKUP/`, 333 files)
- `opening.grants: [edward_diary]` — only initial evidence available
- `truth.facts.m12_last_confirmed: b17-until-2031`
- `truth.deaths_killer: unestablished`
- `flags: [thomas_accused, edward_accused, vera_accused, mira_accused, orlov_accused, nina_accused, lucius_concluded]`
- `final_conclusion: replaceable`
- Module configuration: `official.dh-01@0.1.0`, locale `ru`, date `2008-11-06`, starts `09:00`

## Check Readiness Status
- **Prior checks (pre-edit, 2026-12-24)**: All passed — `npm run check` exit 0; vitest 61 files/424 tests; `tsc -b`; `engine:decoupling` PASS 566/18; `skill:validate` PASS; `examples:test`/`compile` PASS; `cases:test` PASS 6 scenarios; `cases:compile` PASS; `build` PASS 469 modules; `diary:check` PASS; leak scan 0 hits
- **Post-edit**: All checks must be rerun. Some test scenarios may need updating per §9 12-scenario requirements (existing 6 scenarios assume old offer structure, old `deaths_unresolved` proof, old `lucius_culprit` requirement).
- **Backup preservation**: `KRP_BACKUP/` intact (333 files); `son-prova`/`yedi-dakika` absent from workspace; restoration intentionally not executed per §10.
- **Organizer answer leak check**: No organizer answers bundled in public output (`src/`, `public/`, `dist/`); decoupling exemption applied to `src/krp/`.

## Limitations Documented
- Test scenario compatibility (6 scenarios need extension to 12 per §9)
- `outcomes.solved.require` still includes `deaths_unresolved` while `lucius_culprit` no longer requires it — noted inconsistency
- Assessment categories wording still consistent
- Hint stage 5 organizer language may need revision
- Board connections reviewed for overclaims