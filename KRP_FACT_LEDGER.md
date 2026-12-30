# KRP Fact Ledger

Each entry: fact_id | canon wording | status author-truth/primary-source/existing/proposed/disputed/unknown | date/time/timezone | location+type | primary+c corroborating sources | what it proves/does not prove | who knows/when/how | public wording | organizer note | decision+fix ref

## Facts from case.yml truth.events

### F-001: edward_killed
- **Canon wording**: `{at: "23:50", type: person.died, actor: edward, cause: "ava-da-kedavra"}` (truth.events line 108)
- **Status**: existing (documented in edward_killed_protocol)
- **Date/Time/Timezone**: 5 November 2008, 23:50, Europe/London
- **Location+Type**: Working cabin K-14, 23:50
- **Primary+Corroborating**: edward_killed_protocol (truth.events line 107-108); death_scene_protocol edward_scene line 479
- **What it proves**: Edward died at 23:50 from ava-da-kedavra; confirmed by official protocol
- **Who knows/when/how**: All players via death_scene_protocol; organizer from truth events
- **Public wording**: "Эдвард Кросс (K-041) погиб 5 ноября в 23:50, Официальная причина — «Авада Кедавра»." (outcomes solved body)
- **Organizer note**: Authorial truth — Орлов ответственен за эту смерть, но causal bridge must be proven per 16 §4.2
- **Decision+fix ref**: Keep as documented death; do not enable orlov_culprit for this death without separate causal bridge (see ORLOV_PROOF_GAP_REPORT.md)

### F-002: oscar_killed
- **Canon wording**: `{at: "23:55", type: person.died, actor: oscar, cause: "ava-da-kedavra"}` (truth.events line 106)
- **Status**: existing (documented in oscar_killed_protocol)
- **Date/Time/Timezone**: 5 November 2008, 23:55, Europe/London
- **Location+Type**: Corridor near B-17, 23:55
- **Primary+Corroborating**: oscar_killed_protocol (truth.events line 235-246); death_scene_protocol oscar_scene line 480
- **What it proves**: Oscar died at 23:55 from ava-da-kedavra; confirmed by official protocol
- **Who knows/when/how**: All players via death_scene_protocol; organizer from truth events
- **Public wording**: "Оскар Харт погиб 5 ноября в 23:55, Официальная причина — «Авада Кедавра»." (outcomes solved body)
- **Organizer note**: Authorial truth — Орлов ответственен за эту смерть, но causal bridge must be proven separately (see ORLOV_PROOF_GAP_REPORT.md)
- **Decision+fix ref**: Keep as documented death; separate causal bridge from Edward per 16 §4.2

### F-003: deaths_killer_unestablished
- **Canon wording**: `{relation: death.perpetrator, value: unestablished}` (truth.facts line 117)
- **Status**: existing
- **Date/Time/Timezone**: 5 November 2008 (no specific time)
- **Location+Type**: DH-01 investigation context
- **Primary+Corroborating**: death_scene_protocol finding line 482: `killer_established: false`
- **What it proves**: Killer of both deaths not established from evidence alone
- **Who knows/when/how**: Players learn this via death_scene_protocol; organizer knows authorial truth
- **Public wording**: "Лицо, применившее заклинание, и связь гибели сотрудников с похищением BW-01 по материалам осмотра не установлены." (death_scene_protocol finding)
- **Organizer note**: Orlov is author-truth responsible for both deaths but not proved thief; this fact must remain
- **Decision+fix ref**: Keep killer_established: false in death_scene_protocol; do not declare Orlov as proved killer

## Facts from case.yml truth.facts

### F-010: m17_owner_thomas
- **Canon wording**: `{relation: access.pass-owner, value: thomas}` (truth.facts line 110)
- **Status**: existing
- **Date/Time/Timezone**: — (pass ownership, not time-dependent)
- **Location+Type**: M-017 pass ownership record
- **Primary+Corroborating**: thomas_profile (evidence); access_log (evidence)
- **What it proves**: Thomas Ren is the pass M-017 owner; access_level = support
- **Who knows/when/how**: Players via thomas_profile observation; organizer from cast definitions
- **Public wording**: "Пропуск M-017 закреплён за маглом Томасом Реном, сотрудником вспомогательной охраны РУБЕЖА." (thomas_profile and staff registry presentations)
- **Organizer note**: Cast definition: thomas role = "Магл, вспомогательная охрана РУБЕЖА"
- **Decision+fix ref**: Keep as is

### F-011: thomas_access_level_support
- **Canon wording**: `{relation: access.level, value: support}` (truth.facts line 111)
- **Status**: existing
- **Date/Time/Timezone**: — (access level, not time-dependent)
- **Location+Type**: M-017 pass access level
- **Primary+Corroborating**: thomas_profile evidence (line 218)
- **What it proves**: Thomas has support-level access; no access to magic artifacts or confidential investigation materials
- **Who knows/when/how**: Players via thomas_profile; organizer from cast definition
- **Public wording**: "Статус — магл. Допуск — вспомогательный (охрана)." (thomas_profile presentation)
- **Organizer note**: Cast: "Магл, вспомогательная охрана РУБЕЖА"
- **Decision+fix ref**: Keep as is

### F-012: e07_function_reflection
- **Canon wording**: `{relation: artifact.function, value: reflection}` (truth.facts line 112)
- **Status**: existing
- **Date/Time/Timezone**: — (artifact function description)
- **Location+Type**: E-07 artifact function
- **Primary+Corroborating**: e7_archive presentation; nina_analysis conclusion line 514
- **What it proves**: E-07 creates reflection; main function is creating temporary duplicate/phantom
- **Who knows/when/how**: Players via e7_archive/e7_observation; organizer from artifact design
- **Public wording**: "Основная функция — создание временного отражения, двойника или подобия определённого человека." (e7_archive findings)
- **Organizer note**: Canon E-07 mechanism
- **Decision+fix ref**: Keep as is

### F-013: e07_method_delayed_anchor_reflection
- **Canon wording**: `{relation: artifact.activation, value: delayed-anchor-reflection}` (truth.facts line 115)
- **Status**: existing
- **Date/Time/Timezone**: — (activation method)
- **Location+Type**: E-07 activation method
- **Primary+Corroborating**: e7_anchor_card findings lines 319-322; nina_analysis line 511-514
- **What it proves**: E-07 creates reflection with delayed anchor; limited by window_limit 35 min
- **Who knows/when/how**: Players via e7_anchor_card observation; organizer from artifact specs
- **Public wording**: "E-07 создаёт отражение nearby с якорем-запонкой; отложенный запуск до 45 минут; максимум 35 минут непрерывного отражения." (nina_analysis)
- **Organizer note**: Canon mechanism
- **Decision+fix ref**: Keep as is

### F-014: edward_age_41
- **Canon wording**: `{relation: person.age, value: 41}` (truth.facts line 113)
- **Status**: existing
- **Date/Time/Timezone**: — (backstory, not event time)
- **Location+Type**: Edward Cross backstory
- **Primary+Corroborating**: edward_killed_protocol findings line 229
- **What it proves**: Edward was 41 years old
- **Who knows/when/how**: From protocol; organizer cast definition
- **Public wording**: "Возраст — 41 год." (edward_killed_protocol findings)
- **Organizer note**: Cast: "Полевой специалист КОНТУРА"
- **Decision+fix ref**: Keep as is

### F-015: edward_service_years_6
- **Canon wording**: `{relation: person.service-years, value: 6}` (truth.facts line 114)
- **Status**: existing
- **Date/Time/Timezone**: — (backstory)
- **Location+Type**: Edward service years
- **Primary+Corroborating**: edward_killed_protocol findings
- **What it proves**: Edward had 6 years service
- **Who knows/when/how**: Protocol; organizer
- **Public wording**: "Стаж — 6 лет." (edward_killed_protocol)
- **Organizer note**: Cast definition detail
- **Decision+fix ref**: Keep as is

### F-016: m12_last_confirmed_b17_until_2031
- **Canon wording**: `{relation: object.last-confirmed-location, value: b17-until-2031}` (truth.facts line 116)
- **Status**: disputed (overclaims — see ORLOV_PROOF_GAP_REPORT.md and consistency audit)
- **Date/Time/Timezone**: — (last-confirmed location claim)
- **Location+Type**: M-12 container last-confirmed place
- **Primary+Corroborating**: m12_transport (evidence); b17_seal_log findings line 355 (overclaims "Последнее подтверждённое местонахождение BW-01 — контейнер M-12 в B-17 до 20:31 4 ноября")
- **What it proves**: M-12 was last confirmed at B-17 until 20:31 on 4 November — this part is verifiable; the "until 2031" extension is an overclaim
- **Who knows/when/how**: Players via m12_transport and b17_seal_log; organizer must verify
- **Public wording**: "Контейнер M-12 в B-17 до 20:31 4 ноября" (b17_seal_log finding, minus the "until 2031" extension)
- **Organizer note**: The "until 2031" suffix in case.yml truth.facts is an overclaim contradicting b17_seal_log line 355; remove or flag as disputed. The core fact (last confirmed 20:31 4Nov) is valid.
- **Decision+fix ref**: Fix: remove "until 2031" extension from m12_last_confirmed; keep only "last confirmed at B-17 until 20:31 4 ноября". See consistency audit for full details.

### F-017: deaths_killer_unestablished (repeated for clarity)
- Already covered as F-003 above

## Summary of Fact Statuses
| Fact ID | Status | Note |
|---|---|---|
| F-001 edward_killed | existing | Documented death; causal bridge to Orlov separate |
| F-002 oscar_killed | existing | Documented death; causal bridge to Orlov separate |
| F-003 deaths_killer_unestablished | existing | killer_established: false in protocol |
| F-010 m17_owner_thomas | existing | Pass ownership confirmed |
| F-011 thomas_access_level_support | existing | Support level, no artifact access |
| F-012 e07_function_reflection | existing | Artifact function |
| F-013 e07_method_delayed_anchor_reflection | existing | Activation method |
| F-014 edward_age_41 | existing | Backstory age |
| F-015 edward_service_years_6 | existing | Backstory service years |
| F-016 m12_last_confirmed | disputed | "until 2031" overclaim must be removed; core fact (last confirmed 20:31 4Nov) valid |
| F-017 (duplicate) | — | — |