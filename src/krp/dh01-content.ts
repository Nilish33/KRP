/**
 * Player-safe public content for the DH-01 investigation.
 *
 * This module intentionally contains only content that may be shown in the
 * KRP workspace. Organizer-only answers live separately and never enter this
 * module or the public bundle.
 *
 * The authored case locale is Russian; the `en` entry mirrors the same
 * player-safe data so the locale record stays structurally complete.
 */
import type {
  BoardConnectionViewModel,
  CasebookHintStageViewModel,
  CaseCardViewModel,
  CaseNoteViewModel,
  CaseTheoryViewModel,
  DiaryViewModel,
  DispatchNoticeViewModel,
  DispatchOrderViewModel,
  EvidenceEntityViewModel,
  FileRecordViewModel,
  InboxMessageViewModel,
  InboxThreadViewModel,
  OrganizationDivisionViewModel,
  OrganizationViewModel,
  TimelineItemViewModel,
  WebPageViewModel,
} from '../shell/apps/types'
import { createDh01DiaryAndE7Records } from './dh01/records-diary-e7'
import { dh01PassAndTransportRecords } from './dh01/records-pass-transport'
import { dh01LuciusAndDeathRecords } from './dh01/records-lucius-deaths'
import { dh01OrlovEvidenceRecords } from './dh01/records-orlov'
import { dh01StaticRecords } from './dh01/records-static'
import {
  dh01BoardConnections,
  dh01CaseCard,
  dh01DepartmentMessages,
  dh01DispatchNotices,
  dh01DispatchOrders,
  dh01Entities,
  dh01Hints,
  dh01InboxMessages,
  dh01InboxThreads,
  dh01Notes,
  dh01Theories,
  dh01Timeline,
  dh01WebPages,
} from './dh01/sections'

export const DH01_CASE_ID = 'official.dh-01'

/** Runtime evidence ids projected from cases/dh-01/case.yml. */
export const DH01_RUNTIME_EVIDENCE_IDS: ReadonlySet<string> = new Set([
  'edward_diary',
  'e7_archive_request',
  'e7_archive',
  'e7_issue_protocol',
  'e7_anchor_card',
  'e7_observation',
  'nina_analysis',
  'edward_work_notes',
  'access_log',
  'thomas_profile',
  'thomas_shift_log',
  'thomas_lost_pass_report',
  'm12_transport',
  'transport_order',
  'b17_seal_log',
  'service_gate_log',
  'lucius_service_file',
  'rubezh_memo',
  'lucius_draft_letter',
  'oscar_radio_log',
  'death_scene_protocol',
  'edward_killed_protocol',
  'oscar_killed_protocol',
  'bw1_card',
  'azkaban_record',
  'k14_spell_trace',
  'b17_spell_trace',
  'orlev_wand_prior',
  'oscar_radio_audio',
  'orlev_access_log',
  'orlev_radio_log',
  'orlev_token_radio_issue_log',
  'edward_inspection_notice',
  'orlev_duty_journal_audit',
])

/** Exact surviving text of day 4 from the diary of Edward Kross (K-041). */
export const DH01_DIARY_DAY4_TEXT =
  'ДЕНЬ 4 · 5 НОЯБРЯ\n' +
  'Это моя последняя запись.\n' +
  'Уцелели только файлы на моём компьютере. Я опубликовал их на своей странице в интернете.\n' +
  'Ребята, скачайте архив. Вам предстоит выяснить, кто украл Бузинную палочку и где она сейчас.\n' +
  'Они уже здесь. Я слышу шаги...\n' +
  '— Эдвард Кросс, K-041'

export const DH01_DIARY_POSTSCRIPT = 'ВЫ МЕНЯ НЕ НАЙДЁТЕ.'

/** Sender label used by the existing expert-review chat flow in the KRP workspace. */
export const DH01_FORENSICS_LEAD = 'Дежурный эксперт КРП'

export type Dh01Division = OrganizationDivisionViewModel
export type Dh01Organization = OrganizationViewModel

export interface Dh01DepartmentMessage {
  readonly department: string
  readonly message: string
  readonly timestampLabel?: string
}

export interface Dh01DispatchContent {
  readonly orders: readonly DispatchOrderViewModel[]
  readonly notices: readonly DispatchNoticeViewModel[]
  readonly departmentMessages: readonly Dh01DepartmentMessage[]
  /** Allowed dispatch statuses (authoritative list for the case). */
  readonly statuses: readonly string[]
}

export interface Dh01InboxContent {
  readonly messages: readonly InboxMessageViewModel[]
  readonly threads: readonly InboxThreadViewModel[]
}

export interface Dh01Content {
  readonly organization: Dh01Organization
  readonly case: CaseCardViewModel
  readonly records: readonly FileRecordViewModel[]
  readonly entities: readonly EvidenceEntityViewModel[]
  readonly timeline: readonly TimelineItemViewModel[]
  readonly boardConnections: readonly BoardConnectionViewModel[]
  readonly dispatch: Dh01DispatchContent
  readonly inbox: Dh01InboxContent
  readonly notes: readonly CaseNoteViewModel[]
  readonly theories: readonly CaseTheoryViewModel[]
  readonly diary: DiaryViewModel
  readonly hints: readonly CasebookHintStageViewModel[]
  readonly webPages: readonly WebPageViewModel[]
}

const diary: DiaryViewModel = {
  id: 'diary-k-041',
  title: 'Личный дневник Эдварда Кросса — K-041',
  days: [
    {
      day: 'ДЕНЬ 1',
      date: '2 ноября',
      text: '',
      note: 'Оригинал записи не сохранился и в архив не поступил. Содержание дня 1 по имеющимся материалам не восстанавливается.',
    },
    {
      day: 'ДЕНЬ 2',
      date: '3 ноября',
      text: '',
      note: 'Оригинал записи не сохранился и в архив не поступил. Содержание дня 2 по имеющимся материалам не восстанавливается.',
    },
    {
      day: 'ДЕНЬ 3',
      date: '4 ноября',
      text: '',
      note: 'Оригинал записи не сохранился и в архив не поступил. Содержание дня 3 по имеющимся материалам не восстанавливается.',
    },
    {
      day: 'ДЕНЬ 4',
      date: '5 ноября',
      text: DH01_DIARY_DAY4_TEXT,
    },
  ],
  postscript: DH01_DIARY_POSTSCRIPT,
  postscriptNote:
    'Отдельная приписка другой ручкой. Появилась после последней записи Эдварда Кросса; автору дневника она не принадлежит. Автор приписки в материалах не установлен.',
}


const ru: Dh01Content = {
  organization: {
    id: 'krp',
    name: 'КРП',
    description:
      'Независимая секретная организация, созданная после Второй магической войны. Её деятельность связана с поиском, изучением и сохранением опасных магических объектов, документов и сведений, а также с предотвращением повторного формирования тёмных группировок. ' +
      'КРП не является государственным учреждением, не сотрудничает с правительственными структурами и не подчиняется им. ' +
      'В организации работают волшебники и маглы. Маглы выполняют только вспомогательные функции — охрана, техническое обслуживание и другие немагические обязанности — и не имеют доступа к магическим артефактам и конфиденциальным материалам расследований. В служебных реестрах обязательно указывается, является сотрудник волшебником или маглом.',
    divisions: [
      {
        id: 'kontur',
        name: 'КОНТУР',
        description:
          'Поиск, изучение, изъятие, хранение и при необходимости уничтожение опасных магических артефактов.',
      },
      {
        id: 'rubezh',
        name: 'РУБЕЖ',
        description:
          'Поиск бывших сторонников Волан-де-Морта, наблюдение за потенциально опасными группами и предотвращение возрождения тёмных организаций.',
      },
      {
        id: 'palimpsest',
        name: 'ПАЛИМПСЕСТ',
        description:
          'Поиск, изучение, сохранение и систематизация магических документов, архивов и секретной информации.',
      },
    ],
  },

  case: dh01CaseCard,

  records: [
    ...dh01StaticRecords,
    ...createDh01DiaryAndE7Records(diary),
    ...dh01PassAndTransportRecords,
    ...dh01LuciusAndDeathRecords,
    ...dh01OrlovEvidenceRecords,
  ],

  entities: dh01Entities,
  timeline: dh01Timeline,

  dispatch: {
    statuses: ['НЕ НАЧАТО', 'В РАБОТЕ', 'ЗАБЛОКИРОВАНО', 'ОЖИДАЕТ ПРОВЕРКИ', 'ОДОБРЕНО'],
    orders: dh01DispatchOrders,
    notices: dh01DispatchNotices,
    departmentMessages: dh01DepartmentMessages,
  },

  inbox: {
    messages: dh01InboxMessages,
    threads: dh01InboxThreads,
  },

  notes: dh01Notes,
  theories: dh01Theories,
  diary,
  hints: dh01Hints,
  webPages: dh01WebPages,
  boardConnections: dh01BoardConnections,
}

export type Dh01ContentData = Dh01Content

const en: Dh01ContentData = ru

export const dh01Content: Record<'ru' | 'en', Dh01ContentData> = {
  ru,
  en,
}

export function isDh01CaseId(caseId: string | undefined): boolean {
  return caseId === DH01_CASE_ID
}
