# ORLOV Proof Gap Report

Per 16_OPENCODE_EXECUTION_ORDER.md §4.2: "For Edward and Oscar, compose separate causal graphs. For each death, needed: established facts of death, time, and place; evidence of identity and reliability of each source; causal bridge from specific action/omission of Orlova to the corresponding outcome; independent corroboration of key causal link; check of reasonable alternatives and what excludes them; evidence availability to players and correct deduction logic."

## Causal Chain for Edward's Death (Orlov → Edward)

### Established Facts
- **F-001**: Edward died at 23:50 on 5 November 2008 in K-14 cabin (truth.events edward_killed; death_scene_protocol edward_scene)
- **F-002**: Cause of death: ava-da-kedavra (official protocol; death_scene_protocol findings)
- **F-003**: death_scene_protocol.killer_established: false (protocol finding line 482)

### Orlov's Duty, Opportunity, and Access
- **Orlov's role**: Dejurnyi oficer RUBEZHA (cast definition); duty includes monitoring B-17 area and service gates
- **Service gate log**: Orlov admitted leaving post at 23:35 without relieving shift (ask_orlov_absence); call at 23:41 from Oscar went unanswered due to Orlov's dereliction
- **Orlov's admission**: "in 23:35 I left the duty post without relieving the shift, and in the journal I noted service need. The call of Oscar at 23:41 remained unanswered due to me." (ask_orlov_absence)
- **Orlov's range**: Orlov confirmed he did not approach B-17 after 20:31 (ask_orlov_b17); he knows the service gate code is RUBEZHA-wide but cannot say who opened the M-12 seal

### Causal Bridges Proposed (and their status)
| Proposed Bridge | Status | Evidence |
|---|---|---|
| Orlov left post → opportunity to kill Edward in K-14 | INSUFFICIENT | Leaving post at 23:35 does not place Orlov at K-14 at 23:50; no placement evidence |
| Orlov failed to answer Oscar's call → opportunity | INSUFFICIENT | Non-response to call is derivative dereliction; does not establish causal link to Edward's death |
| Orlov used/unused access code on B-17 seal | UNKNOWN/INSUFFICIENT | Orlov admits RUBEZHA code is shared; journal does not fix who entered code; no evidence Orlov specifically used it for B-17 seal |

### Independent Corroboration
- **Death scene protocol**: killer_established: false — explicit protocol statement that killer not established from evidence
- **Edward's location**: K-14 (working cabin); no indication Orlov had access to K-14
- **Orlov's own account**: He admits dereliction but denies involvement in deaths; he insists he did not approach B-17

### Alternative Exclusions
- **Lucius as causal agent**: E-07 false alibi established (reflection, not physical presence); Lucius had opportunity via terminal rub-archive-02 19:42-20:45
- **Thomas as causal agent**: Thomas has support-level access, no access to artifacts or confidential materials; was in canteen 18:55-19:25
- **Nina as causal agent**: No access to K-14, E-07, or M-12/B-17 terminal; worked in KONTAUR wing

### Causal Chain Assessment for Edward
**Conclusion**: No provable causal bridge from Orlov's action/omission to Edward's death in K-14 at 23:50 from existing sources. Presence, duty, motive, opportunity, access, lies, or concealment alone are insufficient per 16 §4.2. The death_scene_protocol explicitly states killer_established: false.

**Gap**: Causal bridge from Orlov's action/omission to Edward's death is NOT established. Therefore: `orlov_culprit` and `orlov_resolved` MUST NOT be enabled for Edward's death.

## Causal Chain for Oscar's Death (Orlov → Oscar)

### Established Facts
- **F-002**: Oscar died at 23:55 on 5 November 2008 in corridor near B-17 (truth.events oscar_killed; death_scene_protocol oscar_scene)
- **F-003**: Cause of death: ava-da-kedavra (official protocol)
- **F-004**: Oscar was in B-17 corridor; he reported noise at 23:38, called RUBEZHA post at 23:41 (unanswered), saw B-17 door ajar at 23:47, entered B-17, connection broke at 23:55 (oscar_radio_log)

### Orlov's Duty, Opportunity, and Access
- **Orlov's admission**: Left post at 23:35 without relieving shift (ask_orlov_absence); returned around 23:58; found Oscar's body
- **Radio log**: call_unanswered at 23:41 "due to me" (Orlov's admission)
- **Orlov's range**: Orlov confirmed he did not go to B-17 after 20:31 (ask_orlov_b17); he knows B-17 door was ajar but cannot say who opened it

### Causal Bridges Proposed (and their status)
| Proposed Bridge | Status | Evidence |
|---|---|---|
| Orlov left post → opportunity to kill Oscar in B-17 corridor | INSUFFICIENT | Leaving post at 23:35 does not place Orlov at B-17 corridor at 23:47-23:55; no placement evidence |
| Orlov failed to answer Oscar's call at 23:41 | INSUFFICIENT | Non-response is admitted dereliction but does not causally establish who killed Oscar; the call was at 23:41, Oscar was already en route to B-17 |
| Orlov opened B-17 seal/M-12 access | UNKNOWN/INSUFFICIENT | Seal override is RUBEZHA code; journal does not fix who entered code; Orlov admits many RUBEZHA staff had access |

### Independent Corroboration
- **Death scene protocol**: killer_established: false — explicit protocol statement
- **Oscar's last activities**: 23:38 noise report; 23:41 call to post (unanswered); 23:47 door ajar; 23:47 entered B-17; 23:55 death
- **Orlov's account**: "I admitted at 23:35 I left the post... I returned around 23:58 and found Oscar's body." (ask_orlov_absence, ask_orlov_oscar)

### Alternative Exclusions
- **Lucius as causal agent**: Lucius was in RUVEZH wing evening 4 Nov; E-07 reflection provided false alibi 19:50-20:25; Nina saw Lucius in corridor ~20:33-20:35 with black cloak
- **Thomas as causal agent**: Thomas had no access to magical artifacts or B-17; was in canteen 18:55-19:25; M-017 pass was in his name but used by masked person at 19:10
- **Nina as causal agent**: Nina saw Lucius in corridor; she initially dismissed Edward's concerns; no access to killers' capabilities

### Causal Chain Assessment for Oscar
**Conclusion**: No provable causal bridge from Orlov's action/omission to Oscar's death in B-17 corridor at 23:55 from existing sources. The radio log shows Orlov admitted leaving post and not answering the call, but this does not establish who applied ava-da-kedavra to Oscar. The death_scene_protocol explicitly states killer_established: false.

**Gap**: Causal bridge from Orlov's action/omission to Oscar's death is NOT established. Therefore: `orlov_culprit` and `orlov_resolved` MUST NOT be enabled for Oscar's death either.

## Overall Assessment per 16 §4.2

### Per Death, Required (not met):
1. ✅ Established facts of death, time, and place — YES for both Edward and Oscar
2. ✅ Evidence of identity and reliability of each source — YES (Orlov's admissions are reliable as admissions against interest)
3. ❌ Causal bridge from specific action/omission of Orlov to corresponding outcome — **NOT ESTABLISHED** for either death
4. ✅ Independent corroboration of key causal link — Partially (death_scene_protocol killer_established: false), but this corroborates the ABSENCE of causal bridge, not its presence
5. ❌ Check of reasonable alternatives and what excludes them — Done (excluded Lucius, Thomas, Nina based on their access/knowledge), but this doesn't establish Orlov's causal role
6. ✅ Evidence availability to players and correct deduction logic — Available, but leads to `deaths_unresolved` conclusion, not `orlav_culprit`

### Final Determination
- **Orlov is author-truth responsible for both deaths** in the sense that the project's creator has assigned Orlov responsibility, but this is NOT the same as "proved thief" or "proved killer"
- **Orlov cannot be declared the culprit** for either death to players without a provable causal bridge per 16 §4.2
- **`orlov_culprit`/`orlov_resolved` MUST NOT be enabled** based on existing sources alone
- **Honest fallback**: `deaths_unresolved` deduction (killer unestablished) is the correct conclusion for both deaths
- **Orlov's dereliction** (leaving post at 23:35, not answering Oscar's call at 23:41) is documented and can be presented to players, but it should not be framed as establishing involvement in the deaths
- **Players should be able to deduce `deaths_unresolved`** for both deaths via `death_scene_protocol.killer_established`, but should NOT be able to conclude `orlov_culprit`

### Recommended Text for Player Communication
"Official protocols record the deaths of Edward Cross and Oscar Hart with the cause of death ava-da-kedavra, but the killer has not been established from the materials of the examination. Artful dereliction of duty by Duty Officer Orlov — he admitted leaving the duty post at 23:35 without relieving the shift, and his failure to answer the call of Oscar Hart at 23:41 — is documented in his own testimony, but this does not establish his involvement in the killings. The question of who applied the killing curse remains open."

## Summary
| Death | Causal Bridge Orlov→Death | Status |
|---|---|---|
| Edward (K-14, 23:50) | NOT ESTABLISHED | `deaths_unresolved`; killer unknown |
| Oscar (corridor B-17, 23:55) | NOT ESTABLISHED | `deaths_unresolved`; killer unknown |

**Orlov's status per game**: Admitted dereliction of duty (left post at 23:35, didn't answer Oscar's call at 23:41), but NOT declared as proved killer or thief. Responsibility for deaths is private/authorial truth, not player-proved fact.

**Player-available outcome**: Both deaths documented; killer unestablished (deaths_unresolved); BW-01 theft unresolved; no one declared as proved culprit for the deaths.