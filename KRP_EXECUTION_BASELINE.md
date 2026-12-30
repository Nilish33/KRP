# KRP Execution Baseline

## Project Structure
- Working directory: `C:\Users\asus\Documents\KRP`
- No git repository; baseline files serve as version records
- Backup at: `C:\Users\asus\Documents\KRP_BACKUP_PRE_EXEC_20261228`
- Temp baseline logs in: `C:\Users\asus\AppData\Local\Temp\opencode\`

## Tool Versions
- Node: v26.14.0
- npm: 11.21.3
- git: 2.56.1.windows.2
- tsc: 5.9.3
- Vite: 7.3.6

## Commands and Results

### Typecheck
```
npm run typecheck
```
- Result: PASS

### Cases Test (npm test -- --reporter=dot)
```
npm test -- --reporter=dot
```
- Result: 424 total: 409 passed, 4 failed, 11 skipped
- Failures: `server/demo-host/service.test.ts`, `server/case-library/library.test.ts`, `server/demo-host/vite-plugin.test.ts`
- All cascade from `case.yml` compile failure/500s

### Cases Compile (npm run cases:test)
```
npm run cases:test
```
- Result: FAIL with schema errors:
  - `/deductions/thomas_cleared/prove/if_missing` additional property
  - `/deductions/thomas_cleared/prove/note` additional property
  - `/deductions/thomas_cleared/require/0` fails pattern `^[a-z][a-z0-9_-]*$` (fact ref `thomas_shift_log.absence`)
  - `/deductions/bw1_left_krp/prove/note` additional property

### Diary Check (npm run diary:check)
```
npm run diary:check
```
- Result: PASS on stale hashes
- YAML block sha256: `0e37b6cee5d512fe765c021a9b9b2a6d7bd2f16687119ecde915800bc828aaf7`
- Diary object sha256: `561f1f0e52cca920ed01c6a8024875212e7418daa7e87a4508a003079ddb88fe`
- Day 4 constant: `e053a60883f46ca78c4887334c8dbaf4e1d98a2dfae81f366a38f2499275decb`
- 25 runtime IDs, 29 authored records

### Diary Photos (Visual Inspection)
- 7 JPGs in `C:\Users\asus\AppData\Local\Temp\opencode\DH01_DIARY_PHOTOS\`
- SHA-256 hashes captured:
  - `E005759091823A22149E084EFAAB513E2A5145E5BF9C5B5A2C04820CA3DA6C5E`
  - `D26732C8A743C5F7328AAB9365D9978A18F3E9DF5F068E261F8A9D2FE1F40987`
  - `1DBA353613F3E3CB0E77DFEFCF11FB6FE1C500BF7B5864A6128CF4126CEDE840`
  - `F4DD8E37342D75E49F01239D4640804A42C5729508C645EA73635D054F2D3794`
  - `44327127326988D193EEAF7A431B050BB16A5D64F145F905A57E56942A781BBC`
  - `2DED43F54D434523FA2B08B1C7C963595EB10251A401CA6AEE94AAECF920C168`
  - `B93448764F09A1067501161C9687538AF6B174031F7B4061D3C83A9057F1921B`
- Photos show days 1–4 + postscript; runtime claims "only day 4 survived / days 1–3 lost" — **CONTRADICTED by photos**
- Current integrity script enforces stale/fabricated version — needs rework

### 12 Scenario Tests (stale, must be rewritten)
| Scenario | Status |
|---|---|
| alternate_routes.yml | Stale vs current case.yml |
| deaths_without_theft.yml | Stale vs current case.yml |
| early_conclusion_guard.yml | Stale vs current case.yml |
| full_solution.yml | Stale vs current case.yml |
| lucius_no_deaths_unresolved.yml | Stale vs current case.yml |
| non_linear_order.yml | Stale vs current case.yml |
| opening_grants.yml | Stale vs current case.yml |
| revision_after_wrong.yml | Stale vs current case.yml |
| route_mira.yml | Stale vs current case.yml |
| route_vera.yml | Stale vs current case.yml |
| wrong_conclusions_orlov_nina.yml | Stale vs current case.yml |
| wrong_conclusion_thomas.yml | Stale vs current case.yml |

### Pre-existing Extra Documents (not to be altered)
- `DH01_AUDIT_FINAL_REPORT.md`
- `KRP_FINAL_REPORT.md`
- `KRP_AUDIT_SUMMARY.md`
- `KRP_STORY_BIBLE.md`
- `KRP_ORGANIZER_GUIDE_RU.md`
- `KRP_USER_GUIDE_RU.md`
- `KRP_PROJECT_NOTEBOOK.md`

## Missing Files (to be created)
- `KRP_FACT_LEDGER.md`
- `KRP_DIALOGUE_CONTINUITY_MATRIX.md`
- `KRP_CONSISTENCY_AUDIT.md`
- `ORLOV_PROOF_GAP_REPORT.md`
- `DIARY_TRANSCRIPTION_PROPOSAL.md`
- `KRP_FINAL_DELIVERY_REPORT.md`
- Updated `README`/run instructions
- `ORGANIZER_QUICK_START.md`
- `PLAYER_FLOW_CHECKLIST.md`

## Key Canonical Constraints (from 16_OPENCODE_EXECUTION_ORDER.md)
- BW-01 theft unresolved; no thief named, no motive, no current location
- Edward + Oscar deaths resolvable only via provable causal bridges for Orlov
- Orlov responsible for both deaths but not proved thief
- Lucius = strong suspect/false lead; neither convicted nor cleared
- Exactly 8 central characters maintained
- `death_scene_protocol.killer_established: false` remains neutral
- P0 `edward_inspection_notice` conflict (B-17 23:50 vs K-14 23:50) unresolved — not used as proven fact
- `bw1_tomb_transfer_act` = proposed document, not self-proving; fallback without claiming B-17 last-confirmed location
- All timestamps need full date, timezone/local-time rule, explicit rollover 5→6 Nov 2008
- No central characters beyond eight
- No `orlov_culprit`/`orlov_resolved` enabled without separate causal chains per death
- Diary originals preserved; hashes kept; `[неразборчиво]` for unreadable text
- Production build if supported; no public deploy

## Baseline PASS/FAIL Summary
- typecheck: PASS
- npm test: 409 pass, 4 fail, 11 skip (424 total) — failures from case.yml compile
- cases:test: BLOCKED — schema invalid
- diary:check: PASS (but with stale expected hashes)
- Production build: not yet verified