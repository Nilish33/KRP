# KRP Dialogue Continuity Matrix

Each entry: dialogue_id | fact_id | wording | truth/lie/memory error/guess/partial/evasion/emotion | what they know at that moment + source/time | unlock condition | what they admit after proof | shared-fact links | allowed variance

## Dialogue Entries (from case.yml conversations + affordances)

### D-001: ask_thomas_about_edward (line 1096-1101)
- **Dialogue ID**: ask_thomas_about_edward
- **Fact ID**: edward_died (F-001); edward_work_notes lucius_sighting F-014/F-015
- **Wording**: "Томас Рен: «Да, он относился к охране по-человечески. 5 ноября он спрашивал меня, кто мог заходить в B-17 и не терял ли я пропуск. Я тогда соврал, что не терял. Он попросил быть внимательнее и сказал, что проверит B-17 вечером. Если бы я сказал ему правду сразу, может, всё было бы иначе»."
- **Truth/Lie/Error**: lie (Tomas lied about not losing the pass); partial memory error (Tomas suppressed his own error)
- **What they know at that moment**: Thomas knows Edward asked him to check B-17 evening 5 Nov; Thomas knows Edward died at 23:50; Thomas knows he lied about the pass
- **Source/Time**: Thomas statement — recorded in ask_thomas_about_edward affordance; Edward's death 5Nov 23:50 from protocol
- **Unlock condition**: Player must observe edward_died deduction; no specific unlock
- **What they admit after proof**: If lucius_culprit is concluded, Thomas admits "I lied about the pass" and reveals the truth about 19:10 masked person
- **Shared-fact links**: edward_died (F-001); thomas_pass_m017 (deduction); access_log (evidence)
- **Allowed variance**: Tomas may or may not have lied about the pass; the fact of his absence 18:50-19:35 is fixed; the lie about "not losing the pass" is variable

### D-002: ask_orlov_absence (line 809-814)
- **Dialogue ID**: ask_orlov_absence
- **Fact ID**: deaths_killer_unestablished (F-003); service_gate_log exit_event F-016 core; oscar_radio_log final_entry line 471
- **Wording**: "Артём Орлов: «Признаю: в 23:35 я ушёл с дежурного стола, не передав смену, а в журнале отметил служебную надобность. Вызов Оскара в 23:41 остался без ответа из-за меня. К B-17 я не подходил — это подтверждают записи пропусков. Готов понести ответственность»."
- **Truth/Lie/Error**: admission of dereliction (truthful); not a lie about B-17 access
- **What they know at that moment**: Orlov knows he left the post at 23:35; knows the call at 23:41 went unanswered because of him; knows he didn't go to B-17
- **Source/Time**: Orlov statement — recorded in ask_orlov_absence affordance; death times 23:50/23:55; radio log 23:41 call_unanswered
- **Unlock condition**: Player must request orlov topic "absence"; evidence service_gate_log observed
- **What they admit after proof**: Admits leaving post; does not admit involvement in deaths or BW-01 theft
- **Shared-fact links**: oscar_radio_log (evidence); service_gate_log (evidence); death_scene_protocol (evidence)
- **Allowed variance**: Orlov may have additional unrecorded actions; the admission that he left post at 23:35 is fixed

### D-003: ask_orlov_death_scene (line 815-820)
- **Dialogue ID**: ask_orlov_death_scene
- **Fact ID**: edward_killed_protocol (F-001); oscar_killed_protocol (F-002); death_scene_protocol (F-003)
- **Wording**: "Артём Орлов: «Эдвард погиб в кабинете K-14 в 23:50, Оскар — в коридоре u B-17 в 23:55. Официальная причина обеих смертей — «Авада Кедавра». Дверь B-17 была приоткрыта, M-12 пуст. Кто применил заклинание, не установлено. Протокол осмотра передаю»."
- **Truth/Lie/Error**: truthful reporting of protocol; no lie about B-17 state
- **What they know at that moment**: Orlov knows Edward died K-14 23:50; Oscar died corridor B-17 23:55; cause ava-da-kedavra; B-17 door ajar; M-12 empty; killer unknown
- **Source/Time**: Orlov statement — recorded in ask_orlov_death_scene affordance; truth.events edward_killed at 23:50; oscar_killed at 23:55; death_scene_protocol
- **Unlock condition**: Player must request orlov topic "death-scene"; evidence death_scene_protocol must be observed
- **What they admit after proof**: Admits protocol findings; does not admit causal role in deaths; does not admit BW-01 involvement
- **Shared-fact links**: edward_killed_protocol (evidence); oscar_killed_protocol (evidence); death_scene_protocol (evidence); m12_transport (evidence); b17_seal_log (evidence)
- **Allowed variance**: Orlov may have omitted details (e.g., his 23:35 post abandonment); the protocol facts themselves are neutral

### D-004: ask_nina_corridor (line 833-838)
- **Dialogue ID**: ask_nina_corridor
- **Fact ID**: service_gate_log exit_event F-016; nina_analysis conclusion line 514
- **Wording**: "Нина Ветрова: «Около 20:33–20:35 4 ноября в восточном служебном коридоре, недалеко от архивного крыла. Люциус Малфой шёл быстро в направлении восточных ворот, в плаще РУБЕЖА, с длинным чёрном кофре. Он на секунду обернулся — я видела его лицо. Печатка была на правой руке, как он обычно носит. В руках у него не было ничего другого»."
- **Truth/Lie/Error**: observation (Nina saw Lucius in corridor); not a lie; Nina's memory error about "might have been someone else" is partial evasion
- **What they know at that moment**: Nina saw Lucius in eastern corridor 20:33-20:35 with black cloak; saw his face for a second; saw ring on right hand; he had nothing in hands
- **Source/Time**: Nina statement — recorded in ask_nina_corridor affordance; 4 November 20:33-20:35; service_gate_log exit at 20:38
- **Unlock condition**: Player must request nina topic "corridor"; evidence service_gate_log observed (exit_event 20:38)
- **What they admit after proof**: If lucius_culprit concluded, Nina's observation is corroborating; she may admit more detail about direction/coat
- **Shared-fact links**: service_gate_log (evidence); nina_analysis (evidence); lucius_backstory (deduction); azkaban_record (deduction)
- **Allowed variance**: Nina may not have seen the full person; "short moment" observation is variable; the fact she saw someone in corridor 20:33-20:35 is fixed

### D-005: ask_lucius_evening (line 839-844)
- **Dialogue ID**: ask_lucius_evening
- **Fact ID**: e7_archive_request (F-012); e7_observation (F-013); lucius_service_file terminal_session line 417-418
- **Wording**: "Люциус Малфой: «Вечером 4 ноября я работал с E-07 в читальном зале ПАЛИМПСЕСТА примерно с 19:50 до 20:25. Затем вернулся в крыло РУБЕЖА. К помещению B-17 и контейнеру M-12 отношения не имею»."
- **Truth/Lie/Error**: partial evasion about B-17/M-12; the E-07 observation interval 19:50-20:25 is technically true (reflection, not physical presence); the "no connection to B-17" is evasive given m12_transport and b17_seal_log
- **What they know at that moment**: Lucius knows he worked with E-07 19:50-20:25 in Palimpsest; he knows he returned to RUVEZH wing; he may know about m12_transport and b17_seal_log through rub-archive-02 session
- **Source/Time**: Lucius statement — recorded in ask_lucius_evening affordance; 4 November 19:50-20:25; e7_observation window 19:50-20:25; terminal session 19:42-20:45
- **Unlock condition**: Player must request lucius topic "evening"; evidence e7_observation observed
- **What they admit after proof**: If e7_false_alibi deduced, Lucius may adjust story; if lucius_culprit concluded, his account collapses
- **Shared-fact links**: e7_archive_request (evidence); e7_observation (evidence); m12_transport (evidence); b17_seal_log (evidence); transport_order (evidence); lucius_service_file (evidence)
- **Allowed variance**: The "approximately 19:50-20:25" claim has variable precision; the "no connection to B-17" is falsifiable by m12_transport/b17_seal_log

### D-006: ask_lucius_after (line 1213-1218)
- **Dialogue ID**: ask_lucius_after
- **Fact ID**: service_gate_log exit_event F-016; b17_seal_log found_state line 361; nina_corridor observation D-004
- **Wording**: "Люциус Малфой: «Вернулся в крыло РУБЕЖА, разбирал бумаги. Около 20:50 ушёл через главный выход. Свидетелей нет — в крыле уже никого не было. К B-17 и восточным воротам я не подходил»."
- **Truth/Lie/Error**: partial — the ~20:50 exit time is consistent with service_gate_log 20:38; "no witnesses" is true (lucius_service_file terminal_session 19:42-20:45 shows he was at terminal); "not to B-17" is falsifiable
- **What they know at that moment**: Lucius knows he returned to RUVEZH wing; he knows he left ~20:50 via main exit; he knows the wing was empty; he may have knowledge of B-17 through rub-archive-02
- **Source/Time**: Lucius statement — recorded in ask_lucius_after affordance; service_gate_log 20:38; b17_seal_log found_state m12-open-empty 06Nov 09:20
- **Unlock condition**: Player must request lucius topic "after"; evidence service_gate_log observed; b17_seal_log observed
- **What they admit after proof**: If deduce_bw1_left_krp, his "no B-17" claim is contradicted; if lucius_culprit concluded, his account is invalid
- **Shared-fact links**: service_gate_log (evidence); b17_seal_log (evidence); nina_corridor D-004; lucius_service_file (evidence)
- **Allowed variance**: The exact exit time (~20:50 vs 20:38) has variable accounting; the "empty wing" claim is fixed (terminal_session shows he was there)

### D-007: ask_orlov_rubezh_access (line 1127-1132)
- **Dialogue ID**: ask_orlov_rubezh_access
- **Fact ID**: lucius_service_file terminal_session line 417-418; rubezh_memo author line 434; transport_order initiator line 339
- **Wording**: "Артём Орлов: «В вечернюю смену 4 ноября в крыле РУБЕЖА находился только Малфой. Двое других сотрудников с доступом к rub-archive-02 были вне здания — это подтверждают табели и пропуска. У Малфоя был доступ к терминалу и к служебным коридорам, но его собственный архивный допуск ограничен. Поэтому он и пользовался общей учётной записью»."
- **Truth/Lie/Error**: overclaim — "только Малфой" is contradicted by rub-archive-02 having multiple users; the conclusion that "he and used shared account" is Orlov's interpretation
- **What they know at that moment**: Orlov claims only Lucius in RUVEZH wing; he claims two other rub-archive-02 users were outside building; he claims Lucius had terminal access
- **Source/Time**: Orlov statement — recorded in ask_orlov_rubezh_access affordance; lucius_service_file terminal_session 19:42-20:45; rubezh_memo preparation 1 Nov; transport_order initiator RUVEZH
- **Unlock condition**: Player must request orlov topic "rubezh-access"; evidence lucius_service_file observed
- **What they admit after proof**: If terminal_match pattern examined, the "shared account" fact is confirmed; the "only Lucius" claim is contradicted by the garbled terminal_match text
- **Shared-fact links**: lucius_service_file (evidence); rubezh_memo (evidence); transport_order (evidence); service_gate_log (evidence)
- **Allowed variance**: Orlov's claim of "only Lucius" is variable and contradicted by the service file garbled text; the "shared account" usage is fixed

### D-008: ask_thomas_shift (line 737-742)
- **Dialogue ID**: ask_thomas_shift
- **Fact ID**: thomas_shift_log (F-016); lucius_visit line 387
- **Wording**: "Томас Рен: «Признаю, в 18:50 я ушёл с поста — стало плохо. Пропуск оставил на столе в караульном помещении, думал, вернусь быстро. В 19:10 я был в столовой, это подтвердит чек. Пропажу заметил около 19:40, но побоялся докладывать. Вот моя объяснительная»."
- **Truth/Lie/Error**: truthful account of events; no lie; the fear of dismissal is real
- **What they know at that moment**: Thomas knows he left post at 18:50; left pass on table; he was in canteen 18:55-19:25 (check 19:02); he noticed loss ~19:40; he filed explanatory note later
- **Source/Time**: Thomas statement — recorded in ask_thomas_shift affordance; thomas_shift_log findings lines 385-389; canteen check 19:02
- **Unlock condition**: Player must request thomas topic "shift"; no specific unlock needed
- **What they admit after proof**: Admission is already full; if thomas_cleared deduced, his account is validated; if not, his fear of dismissal remains
- **Shared-fact links**: thomas_shift_log (evidence); thomas_lost_pass_report (evidence); canteen check (implicit)
- **Allowed variance**: The exact time of noticing loss (~19:40) has minor variance; the fear of dismissal is personal and variable

### D-009: ask_vera_issue (line 743-748)
- **Dialogue ID**: ask_vera_issue
- **Fact ID**: e7_issue_protocol (F-012); e7_archive_request (F-012); Vera findings line 300-312
- **Wording**: "Вера Лебедева: «E-07 выдавали по запросу РУБЕЖА. Заявитель — Люциус Малфой, выдача в 19:00. Вторую подпись я не оформила — он торопил и ссылался на срочную сверку. Я понимаю, что нарушила регламент. Протокол выдачи передаю в дело»."
- **Truth/Lie/Error**: truthful; Vera acknowledges she violated regrlement by not getting second signature; no lie about who requested
- **What they know at that moment**: Vera knows E-07 was requested by Lucius; issued at 19:00; she didn't get second signature; she knows she violated protocol
- **Source/Time**: Vera statement — recorded in ask_vera_issue affordance; e7_issue_protocol findings lines 300-312; e7_archive_request at 18:40
- **Unlock condition**: Player must request vera topic "e7-issue"; no specific unlock
- **What they admit after proof**: Already truthful; if present_issue_vera, she re-affirms her account; if anchor-who probed, she identifies the cufflink
- **Shared-fact links**: e7_issue_protocol (evidence); e7_archive_request (evidence); e7_anchor_card (evidence); ver_profile (implicit)
- **Allowed variance**: The "he hurried" assessment is subjective; the "I understood I violated regrlement" is her honest assessment

### D-010: ask_nina_edward (line 821-826)
- **Dialogue ID**: ask_nina_edward
- **Fact ID**: edward_work_notes (F-014/F-015); nina_analysis conclusion line 514; edward_warning line 1182-1187
- **Wording**: "Нина Ветрова: «Эдвард в последние дни был встревожен. 4 ноября он говорил о странном двойнике в читальном зале и о контейнере M-12. Я отмахнулась — теперь жалею. Его рабочие заметки сохранились, передаю их в дело»."
- **Truth/Lie/Error**: Nina's initial dismissal is error/partial evasion; Edward's concern is confirmed by edward_work_notes warning line 498
- **What they know at that moment**: Nina knows Edward was worried; she saw his warning about double-nighter and M-12; she regrets not taking it seriously
- **Source/Time**: Nina statement — recorded in ask_nina_edward affordance; edward_work_notes findings lines 489-504; nina_analysis lines 505-520
- **Unlock condition**: Player must request nina topic "edward"; no specific unlock
- **What they admit after proof**: If present_nina_notes, she admits more and promises help; if nina_analysis observed, she confirms reflection-not-lucius conclusion
- **Shared-fact links**: edward_work_notes (evidence); nina_analysis (evidence); e7_anchor_card (evidence); lucius_backstory (deduction)
- **Allowed variance**: Nina's regret is personal; the fact Edward expressed concern is fixed; the "I excluded Lucius physically" from nina_analysis conclusion is falsifiable by e7_observation

## Summary of Dialogue Status
| Dialogue ID | Character | Key Fact | Status |
|---|---|---|---|
| D-001 | Thomas | edward ask about B-17 check | active; lie about pass detectable |
| D-002 | Orlov | Post abandonment at 23:35 | admitted; no B-17 involvement claimed |
| D-003 | Orlov | Death scene protocol | truthful reporting; killer unknown |
| D-004 | Nina | Lucius in corridor 20:33-20:35 | observed; corroborated by service_gate_log |
| D-005 | Lucius | E-07 evening 19:50-20:25 | partially evasive about B-17 |
| D-006 | Lucius | After 20:50 exit | partially contradicted by BW-17 chain |
| D-007 | Orlov | RUVEZH access — only Lucius | overclaim; contradicted by service file |
| D-008 | Thomas | Shift 18:50-19:35 | fully admitted |
| D-009 | Vera | E-07 issuance 19:00 no 2nd sig | acknowledged protocol violation |
| D-009 | Nina | Edward concerned about double/fork | initially dismissed; now accessible |