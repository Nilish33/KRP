import { useId, useState } from 'react'
import alignLeftIcon from 'lucide-static/icons/align-left.svg'
import checkIcon from 'lucide-static/icons/circle-check.svg'
import chevronRightIcon from 'lucide-static/icons/chevron-right.svg'
import externalLinkIcon from 'lucide-static/icons/external-link.svg'
import folderIcon from 'lucide-static/icons/folder.svg'
import listChecksIcon from 'lucide-static/icons/list-checks.svg'
import listTodoIcon from 'lucide-static/icons/list-todo.svg'
import panelLeftIcon from 'lucide-static/icons/panel-left.svg'
import squarePenIcon from 'lucide-static/icons/square-pen.svg'
import typeIcon from 'lucide-static/icons/type.svg'
import userSearchIcon from 'lucide-static/icons/user-search.svg'

import { useUiCopy, type AppLocale } from '../../ui-locale'
import { AppScaffold, CountBadge, EmptyState } from './shared'
import type {
  CasebookHintStageViewModel,
  CasebookViewModel,
  CaseNoteViewModel,
  CaseTheoryStatus,
  CaseTheoryViewModel,
  CaseCardViewModel,
  DeductionStatus,
  DiaryViewModel,
  EvidenceLinkViewModel,
  OrganizationViewModel,
  TimelineItemViewModel,
} from './types'
import './casebook-realistic.css'

export interface CasebookLabels {
  readonly title: string
  readonly eyebrow: string
  readonly notes: string
  readonly deductions: string
  readonly emptyNotes: string
  readonly emptyDeductions: string
  readonly ready: string
  readonly supported: string
  readonly waiting: string
  readonly result: string
  readonly testDeduction: string
  readonly openEvidence: string
  readonly leads: string
  readonly openLead: string
  readonly contactActions: string
  readonly contactActionsHint: string
  readonly contactActionReady: string
  readonly contactActionPending: string
  readonly contactActionCompleted: string
  readonly calls: string
  readonly browser: string
  readonly files: string
  readonly teamSpace: string
  readonly casePlan: string
  readonly openSteps: (count: number) => string
  readonly leadHint: string
  /* DH-01 authored case sections */
  readonly sections: string
  readonly sectionCase: string
  readonly sectionDiary: string
  readonly sectionTimeline: string
  readonly sectionNotes: string
  readonly sectionTheories: string
  readonly sectionHints: string
  readonly hintsIntro: string
  readonly hintLevelLabels: readonly [string, string, string]
  readonly hintEmpty: string
  readonly organization: string
  readonly divisions: string
  readonly departments: string
  readonly keyPersons: string
  readonly evidenceEntities: string
  readonly documents: string
  readonly openQuestions: string
  readonly openDocument: string
  readonly caseStatus: string
  readonly diaryNotPreserved: string
  readonly diaryPostscript: string
  readonly diaryDays: string
  readonly diarySavedDays: (count: number) => string
  readonly timelineEmpty: string
  readonly notesEmpty: string
  readonly theoriesEmpty: string
  readonly theoryOpen: string
  readonly theorySupported: string
  readonly theoryRefuted: string
}

const LABELS: Readonly<Record<AppLocale, CasebookLabels>> = {
  tr: {
    title: 'Vaka Notları', eyebrow: 'Vaka Notları', notes: 'Notlar', deductions: 'Çıkarımlar',
    emptyNotes: 'Henüz bir saha notu yok.', emptyDeductions: 'Henüz değerlendirilecek bir çıkarım yok.',
    ready: 'Hazır', supported: 'Doğrulandı', waiting: 'Daha fazla kanıt gerekli', result: 'Sonuç',
    testDeduction: 'Değerlendir', openEvidence: 'Kanıtı aç', leads: 'Sıradaki adımlar', openLead: 'Uygulamayı aç',
    contactActions: 'Kişi araştırması', contactActionsHint: 'Adli İnceleme bağlantısı', contactActionReady: 'Araştır',
    contactActionPending: 'Araştırılıyor', contactActionCompleted: 'Kişilere eklendi', calls: 'Aramalar', browser: 'Safari',
    files: 'Finder', teamSpace: 'Ekip Alanı', casePlan: 'Vaka planı', openSteps: (count) => `${count} açık adım`,
    leadHint: 'Bir adım seç. İlgili uygulama açılacak.',
    sections: 'Dosya bölümleri', sectionCase: 'Vaka kartı', sectionDiary: 'Günlük K-041',
    sectionTimeline: 'Zaman çizelgesi', sectionNotes: 'Notlar', sectionTheories: 'Sürümler',
    sectionHints: 'İpuçları',
    hintsIntro: 'İpuçları kademeli açılır: önce yön, sonra belgeler ve çelişkiler, en son mantıksal ipucu. Her düzey isteğe bağlıdır.',
    hintLevelLabels: ['Düzey 1 · yön', 'Düzey 2 · belgeler ve çelişkiler', 'Düzey 3 · mantıksal ipucu'],
    hintEmpty: 'Henüz ipucu yok.',
    organization: 'Kurum', divisions: 'Birimler', departments: 'Birimler', keyPersons: 'Kilit kişiler',
    evidenceEntities: 'Kanıtlar ve varlıklar', documents: 'Vaka belgeleri', openQuestions: 'Açık sorular',
    openDocument: 'Belgeyi aç', caseStatus: 'Durum', diaryNotPreserved: 'Kayıt korunmadı',
    diaryPostscript: 'Ek not', diaryDays: 'Günlük günleri', diarySavedDays: (count) => `${count} gün korundu`,
    timelineEmpty: 'Henüz zaman çizelgesi yok.', notesEmpty: 'Henüz not yok.', theoriesEmpty: 'Henüz sürüm yok.',
    theoryOpen: 'Açık', theorySupported: 'Doğrulandı', theoryRefuted: 'Çürütüldü',
  },
  en: {
    title: 'Case Notes', eyebrow: 'Case Notes', notes: 'Notes', deductions: 'Deductions',
    emptyNotes: 'No field notes yet.', emptyDeductions: 'No deductions to assess yet.',
    ready: 'Ready', supported: 'Verified', waiting: 'More evidence needed', result: 'Result',
    testDeduction: 'Assess', openEvidence: 'Open evidence', leads: 'Next steps', openLead: 'Open app',
    contactActions: 'Contact research', contactActionsHint: 'Forensics connection', contactActionReady: 'Research',
    contactActionPending: 'Researching', contactActionCompleted: 'Added to contacts', calls: 'Calls', browser: 'Safari',
    files: 'Finder', teamSpace: 'Team Space', casePlan: 'Case plan',
    openSteps: (count) => `${count} open ${count === 1 ? 'step' : 'steps'}`,
    leadHint: 'Select a step to open the related app.',
    sections: 'Case sections', sectionCase: 'Case card', sectionDiary: 'K-041 diary',
    sectionTimeline: 'Timeline', sectionNotes: 'Notes', sectionTheories: 'Theories',
    sectionHints: 'Hints',
    hintsIntro: 'Hints open in stages: direction first, then materials and contradictions, and finally a logical hint. Every level is optional.',
    hintLevelLabels: ['Level 1 · direction', 'Level 2 · materials and contradictions', 'Level 3 · logical hint'],
    hintEmpty: 'No hints yet.',
    organization: 'Organization', divisions: 'Divisions', departments: 'Departments', keyPersons: 'Key persons',
    evidenceEntities: 'Evidence and entities', documents: 'Case documents', openQuestions: 'Open questions',
    openDocument: 'Open document', caseStatus: 'Status', diaryNotPreserved: 'Record not preserved',
    diaryPostscript: 'Postscript', diaryDays: 'Diary days', diarySavedDays: (count) => `${count} ${count === 1 ? 'day' : 'days'} preserved`,
    timelineEmpty: 'No timeline yet.', notesEmpty: 'No notes yet.', theoriesEmpty: 'No theories yet.',
    theoryOpen: 'Open', theorySupported: 'Supported', theoryRefuted: 'Refuted',
  },
  ru: {
    title: 'Записи дела', eyebrow: 'Записи дела', notes: 'Записи', deductions: 'Выводы',
    emptyNotes: 'Пока нет полевых заметок.', emptyDeductions: 'Пока нет выводов для оценки.',
    ready: 'Готово', supported: 'Проверено', waiting: 'Нужно больше доказательств', result: 'Результат',
    testDeduction: 'Оценить', openEvidence: 'Открыть доказательство', leads: 'Следующие шаги', openLead: 'Открыть приложение',
    contactActions: 'Исследование контактов', contactActionsHint: 'Связь с экспертизой', contactActionReady: 'Исследовать',
    contactActionPending: 'Исследование', contactActionCompleted: 'Добавлено в контакты', calls: 'Звонки', browser: 'Safari',
    files: 'Finder', teamSpace: 'Область команды', casePlan: 'План дела', openSteps: (count) => `${count} ${count === 1 ? 'открытый шаг' : 'открытых шагов'}`,
    leadHint: 'Выберите шаг, чтобы открыть связанное приложение.',
    sections: 'Разделы дела', sectionCase: 'Карточка дела', sectionDiary: 'Дневник K-041',
    sectionTimeline: 'Хронология', sectionNotes: 'Заметки', sectionTheories: 'Версии',
    sectionHints: 'Подсказки',
    hintsIntro: 'Подсказки раскрываются по уровням: сначала направление поиска, затем материалы и противоречия, в конце — логическая подсказка. Любой уровень можно не открывать.',
    hintLevelLabels: ['Уровень 1 · направление', 'Уровень 2 · материалы и противоречия', 'Уровень 3 · логическая подсказка'],
    hintEmpty: 'Подсказок пока нет.',
    organization: 'Организация', divisions: 'Подразделения', departments: 'Подразделения', keyPersons: 'Ключевые лица',
    evidenceEntities: 'Доказательства и сущности', documents: 'Документы дела', openQuestions: 'Открытые вопросы',
    openDocument: 'Открыть документ', caseStatus: 'Статус', diaryNotPreserved: 'Запись не сохранилась',
    diaryPostscript: 'Приписка', diaryDays: 'Дни дневника', diarySavedDays: (count) => `сохранено ${count} ${count === 1 ? 'день' : 'дня'}`,
    timelineEmpty: 'Хронология пока не заполнена.', notesEmpty: 'Заметок пока нет.', theoriesEmpty: 'Версий пока нет.',
    theoryOpen: 'Открытая', theorySupported: 'Подтверждена', theoryRefuted: 'Опровергнута',
  },
}

export type CasebookSectionId = 'case' | 'diary' | 'timeline' | 'notes' | 'theories' | 'hints'

export interface CasebookAppProps {
  readonly model: CasebookViewModel
  readonly labels?: Partial<CasebookLabels>
  readonly onSelectEntry?: (entryId: string) => void
  readonly onSelectSection?: (sectionId: CasebookSectionId) => void
  readonly onAttemptDeduction?: (deductionId: string) => void
  readonly onOpenEvidence?: (evidenceId: string) => void
  readonly onOpenLead?: (surface: 'phone' | 'web' | 'files' | 'casebook' | 'inbox') => void
  readonly onContactAction?: (affordanceId: string) => void
  readonly onOpenLink?: (linkId: string) => void
  readonly onOpenRecord?: (recordId: string) => void
  readonly onSelectDiaryDay?: (dayIndex: number) => void
  readonly busy?: boolean
}

function LinkChip({
  link,
  labels,
  onOpenLink,
}: {
  readonly link: EvidenceLinkViewModel
  readonly labels: CasebookLabels
  readonly onOpenLink?: (linkId: string) => void
}) {
  if (!onOpenLink) return <span className="detective-chip">{link.label}</span>
  return (
    <button
      type="button"
      className="detective-chip casebook-link-chip"
      onClick={() => onOpenLink(link.id)}
    >
      <img className="casebook-evidence-link__mark" src={externalLinkIcon} alt="" aria-hidden="true" />
      {link.label}
      <span className="detective-sr-only"> — {labels.openDocument}</span>
    </button>
  )
}

function CaseCardSection({
  card,
  organization,
  labels,
  onOpenLink,
}: {
  readonly card: CaseCardViewModel
  readonly organization?: OrganizationViewModel
  readonly labels: CasebookLabels
  readonly onOpenLink?: (linkId: string) => void
}) {
  const documentTitles = new Set(card.documents)
  const extraLinks = (card.documentLinks ?? []).filter(({ label }) => !documentTitles.has(label))
  return (
    <div className="casebook-dossier">
      <header className="casebook-dossier__header">
        <p className="casebook-dossier__number">{card.number}</p>
        <h3>{card.title}</h3>
        <span className="casebook-dossier__status">
          <small>{labels.caseStatus}</small>
          <strong>{card.status}</strong>
        </span>
      </header>
      <p className="casebook-dossier__summary">{card.summary}</p>

      <dl className="casebook-dossier__facts">
        <div>
          <dt>{labels.departments}</dt>
          <dd>{card.departments.join(' · ')}</dd>
        </div>
        <div>
          <dt>{labels.keyPersons}</dt>
          <dd>{card.keyPersons.join(' · ')}</dd>
        </div>
        <div>
          <dt>{labels.evidenceEntities}</dt>
          <dd>{card.evidence.join(' · ')}</dd>
        </div>
      </dl>

      {organization ? (
        <section className="casebook-dossier__organization" aria-label={labels.organization}>
          <h4>{labels.organization} · {organization.name}</h4>
          <p>{organization.description}</p>
          <ul className="casebook-dossier__divisions">
            {organization.divisions.map((division) => (
              <li key={division.id}>
                <strong>{division.name}</strong>
                <span>{division.description}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="casebook-dossier__documents" aria-label={labels.documents}>
        <h4>{labels.documents}</h4>
        <ul>
          {card.documents.map((title) => {
            const linked = (card.documentLinks ?? []).find((link) => link.label === title)
            if (linked) {
              return (
                <li key={title}>
                  <LinkChip link={linked} labels={labels} onOpenLink={onOpenLink} />
                </li>
              )
            }
            return <li key={title}>{title}</li>
          })}
        </ul>
        {extraLinks.length > 0 ? (
          <div className="casebook-dossier__links">
            {extraLinks.map((link) => (
              <LinkChip key={`extra:${link.id}:${link.label}`} link={link} labels={labels} onOpenLink={onOpenLink} />
            ))}
          </div>
        ) : null}
      </section>

      <section className="casebook-dossier__questions" aria-label={labels.openQuestions}>
        <h4>{labels.openQuestions}</h4>
        <ol>
          {card.openQuestions.map((question) => <li key={question}>{question}</li>)}
        </ol>
      </section>
    </div>
  )
}

function DiarySection({
  diary,
  labels,
  dayIndex,
  onSelectDay,
}: {
  readonly diary: DiaryViewModel
  readonly labels: CasebookLabels
  readonly dayIndex: number
  readonly onSelectDay: (index: number) => void
}) {
  const activeDay = diary.days[dayIndex] ?? diary.days[diary.days.length - 1]
  const savedCount = diary.days.filter(({ text }) => text.trim().length > 0).length
  return (
    <div className="casebook-diary">
      <header className="casebook-diary__header">
        <p>{diary.title}</p>
        <h3>{activeDay?.day} · {activeDay?.date}</h3>
        <small>{labels.diarySavedDays(savedCount)}</small>
      </header>
      <nav className="casebook-diary__days" aria-label={labels.diaryDays}>
        {diary.days.map((day, index) => (
          <button
            key={`${day.day}:${day.date}`}
            type="button"
            className={index === dayIndex ? 'is-active' : undefined}
            aria-pressed={index === dayIndex}
            onClick={() => onSelectDay(index)}
          >
            <strong>{day.day}</strong>
            <small>{day.date}</small>
          </button>
        ))}
      </nav>
      {activeDay ? (
        activeDay.text.trim().length > 0 ? (
          <div className="casebook-diary__text">
            {activeDay.text.split('\n').map((line, index) => (
              <p key={index} className={index === 0 ? 'casebook-diary__day-line' : undefined}>{line}</p>
            ))}
          </div>
        ) : (
          <div className="casebook-diary__missing" role="note">
            <strong>{labels.diaryNotPreserved}</strong>
            {activeDay.note ? <p>{activeDay.note}</p> : null}
          </div>
        )
      ) : null}
      {diary.postscript ? (
        <aside className="casebook-diary__postscript" aria-label={labels.diaryPostscript}>
          <small>{labels.diaryPostscript}</small>
          <p>{diary.postscript}</p>
          {diary.postscriptNote ? <span>{diary.postscriptNote}</span> : null}
        </aside>
      ) : null}
    </div>
  )
}

function TimelineSection({
  items,
  labels,
  onOpenLink,
}: {
  readonly items: readonly TimelineItemViewModel[]
  readonly labels: CasebookLabels
  readonly onOpenLink?: (linkId: string) => void
}) {
  if (items.length === 0) return <EmptyState title={labels.timelineEmpty} />
  return (
    <ol className="casebook-timeline">
      {items.map((item) => (
        <li key={item.id}>
          <time>{item.time}</time>
          <div>
            <h4>{item.title}</h4>
            {item.description ? <p>{item.description}</p> : null}
            {item.links && item.links.length > 0 ? (
              <div className="casebook-timeline__links">
                {item.links.map((link) => (
                  <LinkChip key={`${item.id}:${link.id}`} link={link} labels={labels} onOpenLink={onOpenLink} />
                ))}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

function NotesSection({
  notes,
  labels,
  onOpenLink,
}: {
  readonly notes: readonly CaseNoteViewModel[]
  readonly labels: CasebookLabels
  readonly onOpenLink?: (linkId: string) => void
}) {
  if (notes.length === 0) return <EmptyState title={labels.notesEmpty} />
  return (
    <div className="casebook-authored-notes">
      {notes.map((note) => (
        <article key={note.id}>
          <header>
            <h4>{note.title}</h4>
            {note.timestampLabel ? <time>{note.timestampLabel}</time> : null}
          </header>
          {note.body.split('\n').map((line, index) => <p key={index}>{line}</p>)}
          {note.links && note.links.length > 0 ? (
            <footer>
              {note.links.map((link) => (
                <LinkChip key={`${note.id}:${link.id}`} link={link} labels={labels} onOpenLink={onOpenLink} />
              ))}
            </footer>
          ) : null}
        </article>
      ))}
    </div>
  )
}

function TheoriesSection({
  theories,
  labels,
}: {
  readonly theories: readonly CaseTheoryViewModel[]
  readonly labels: CasebookLabels
}) {
  if (theories.length === 0) return <EmptyState title={labels.theoriesEmpty} />
  const statusLabel: Record<CaseTheoryStatus, string> = {
    open: labels.theoryOpen,
    supported: labels.theorySupported,
    refuted: labels.theoryRefuted,
  }
  return (
    <ul className="casebook-theories">
      {theories.map((theory) => (
        <li key={theory.id} data-status={theory.status}>
          <span className="casebook-theories__status">{statusLabel[theory.status]}</span>
          <h4>{theory.title}</h4>
          {theory.summary ? <p>{theory.summary}</p> : null}
        </li>
      ))}
    </ul>
  )
}

function HintsSection({
  stages,
  labels,
}: {
  readonly stages: readonly CasebookHintStageViewModel[]
  readonly labels: CasebookLabels
}) {
  if (stages.length === 0) return <EmptyState title={labels.hintEmpty} />
  return (
    <div className="casebook-hints">
      <p className="casebook-hints__intro">{labels.hintsIntro}</p>
      <ol className="casebook-hints__stages">
        {stages.map((stage, stageIndex) => (
          <li key={stage.id} className="casebook-hints__stage">
            <header>
              <span aria-hidden="true">{String(stageIndex + 1).padStart(2, '0')}</span>
              <h4>{stage.title}</h4>
            </header>
            <div className="casebook-hints__levels">
              {stage.levels.map((text, levelIndex) => (
                <details key={`${stage.id}:${levelIndex}`} className="casebook-hints__level">
                  <summary>{labels.hintLevelLabels[levelIndex] ?? labels.hintLevelLabels[labels.hintLevelLabels.length - 1]}</summary>
                  <p>{text}</p>
                </details>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function CasebookApp({
  model,
  labels: labelOverrides,
  onSelectEntry,
  onSelectSection,
  onAttemptDeduction,
  onOpenEvidence,
  onOpenLead,
  onContactAction,
  onOpenLink,
  onOpenRecord,
  onSelectDiaryDay,
  busy = false,
}: CasebookAppProps) {
  const deductionsTitleId = useId()
  const labels = { ...useUiCopy(LABELS), ...labelOverrides }
  const [diaryDayIndex, setDiaryDayIndex] = useState<number | undefined>(undefined)
  const hasAuthoredContent = Boolean(
    model.caseCard
    || model.organization
    || model.diary
    || (model.timeline && model.timeline.length > 0)
    || (model.notes && model.notes.length > 0)
    || (model.theories && model.theories.length > 0)
    || (model.hints && model.hints.length > 0),
  )
  const sectionIds: readonly CasebookSectionId[] = [
    ...(model.caseCard || model.organization ? ['case' as const] : []),
    ...(model.diary ? ['diary' as const] : []),
    ...(model.timeline && model.timeline.length > 0 ? ['timeline' as const] : []),
    ...(model.notes && model.notes.length > 0 ? ['notes' as const] : []),
    ...(model.theories && model.theories.length > 0 ? ['theories' as const] : []),
    ...(model.hints && model.hints.length > 0 ? ['hints' as const] : []),
  ]
  const sectionLabel: Record<CasebookSectionId, string> = {
    case: labels.sectionCase,
    diary: labels.sectionDiary,
    timeline: labels.sectionTimeline,
    notes: labels.sectionNotes,
    theories: labels.sectionTheories,
    hints: labels.sectionHints,
  }
  const activeSection = hasAuthoredContent && model.selectedSectionId && sectionIds.includes(model.selectedSectionId as CasebookSectionId)
    ? model.selectedSectionId as CasebookSectionId
    : undefined
  const selectedEntry = model.entries.find(({ id }) => id === model.selectedEntryId) ?? model.entries[0]
  const diary = model.diary
  const diaryDefaultIndex = diary
    ? (() => {
      const saved = diary.days.findIndex(({ text }) => text.trim().length > 0)
      return saved >= 0 ? saved : Math.max(0, diary.days.length - 1)
    })()
    : 0
  const activeDiaryDay = diaryDayIndex !== undefined && diary && diaryDayIndex < diary.days.length
    ? diaryDayIndex
    : diaryDefaultIndex
  const statusLabel: Record<DeductionStatus, string> = {
    ready: labels.ready,
    supported: labels.supported,
    waiting: labels.waiting,
  }
  const surfaceLabel = {
    phone: labels.calls,
    web: labels.browser,
    files: labels.files,
    casebook: labels.title,
    inbox: labels.teamSpace,
  } as const
  const linkHandler = onOpenLink ?? onOpenRecord

  return (
    <AppScaffold
      title={model.heading ?? labels.title}
      eyebrow={labels.eyebrow}
      meta={model.phaseLabel ? <span className="detective-stamp">{model.phaseLabel}</span> : undefined}
      toolbar={(
        <div className="casebook-toolbar" aria-hidden="true">
          <span><img src={panelLeftIcon} alt="" /></span>
          <span><img src={squarePenIcon} alt="" /></span>
        </div>
      )}
      className="casebook-app"
    >
      <div className="casebook-app__layout">
        <aside className="casebook-sidebar">
          <div className="casebook-sidebar__heading">
            <img className="casebook-sidebar__folder" src={folderIcon} alt="" aria-hidden="true" />
            <strong>{labels.title}</strong>
            <CountBadge value={hasAuthoredContent ? sectionIds.length : model.entries.length} label={labels.notes} />
          </div>
          {hasAuthoredContent ? (
            <nav className="detective-index casebook-sections" aria-label={labels.sections}>
              <div className="detective-section-title">
                <h3>{labels.sections}</h3>
              </div>
              <ol>
                {sectionIds.map((sectionId) => {
                  const active = activeSection === sectionId
                  return (
                    <li key={sectionId}>
                      <button
                        type="button"
                        className={active ? 'is-active' : undefined}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onSelectSection?.(sectionId)}
                      >
                        <span>{sectionLabel[sectionId]}</span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
          ) : null}
          <nav className="detective-index" aria-label={hasAuthoredContent ? labels.notes : labels.notes}>
            <div className="detective-section-title">
              <h3>{labels.notes}</h3>
            </div>
            {model.entries.length === 0 ? (
              <EmptyState title={labels.emptyNotes} />
            ) : (
              <ol>
                {model.entries.map((entry, index) => {
                  const active = !activeSection && entry.id === selectedEntry?.id
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        className={active ? 'is-active' : undefined}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onSelectEntry?.(entry.id)}
                      >
                        <span>{String(index + 1).padStart(2, '0')}</span>
                        <span>
                          <strong>{entry.title}</strong>
                          <small>{entry.eyebrow ?? entry.timestampLabel}</small>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            )}
          </nav>
        </aside>

        <main className="casebook-editor">
          <div className="casebook-editor__bar" aria-hidden="true">
            <span><img src={alignLeftIcon} alt="" /></span>
            <span><img src={typeIcon} alt="" /></span>
            <span><img src={listChecksIcon} alt="" /></span>
          </div>
          <article className="casebook-page" aria-live="polite">
            {activeSection ? (
              <>
                <header className="casebook-page__section-header">
                  <p>{labels.sections}</p>
                  <h3>{sectionLabel[activeSection]}</h3>
                </header>
                {activeSection === 'case' && model.caseCard ? (
                  <CaseCardSection
                    card={model.caseCard}
                    organization={model.organization}
                    labels={labels}
                    onOpenLink={linkHandler}
                  />
                ) : null}
                {activeSection === 'diary' && diary ? (
                  <DiarySection
                    diary={diary}
                    labels={labels}
                    dayIndex={activeDiaryDay}
                    onSelectDay={(index) => {
                      setDiaryDayIndex(index)
                      onSelectDiaryDay?.(index)
                    }}
                  />
                ) : null}
                {activeSection === 'timeline' && model.timeline ? (
                  <TimelineSection items={model.timeline} labels={labels} onOpenLink={linkHandler} />
                ) : null}
                {activeSection === 'notes' && model.notes ? (
                  <NotesSection notes={model.notes} labels={labels} onOpenLink={linkHandler} />
                ) : null}
                {activeSection === 'theories' && model.theories ? (
                  <TheoriesSection theories={model.theories} labels={labels} />
                ) : null}
                {activeSection === 'hints' && model.hints ? (
                  <HintsSection stages={model.hints} labels={labels} />
                ) : null}
              </>
            ) : selectedEntry ? (
              <>
                <header>
                  <p>{selectedEntry.eyebrow ?? labels.notes}</p>
                  <h3>{selectedEntry.title}</h3>
                  {selectedEntry.timestampLabel ? <time>{selectedEntry.timestampLabel}</time> : null}
                </header>
                <p className="casebook-page__body">{selectedEntry.body}</p>
                {model.contactActions && model.contactActions.length > 0 ? (
                  <section
                    className="casebook-contact-actions"
                    aria-label={labels.contactActions}
                    aria-busy={model.contactActions.some(({ status }) => status === 'pending') || undefined}
                  >
                    <header>
                      <span className="casebook-contact-actions__mark" aria-hidden="true">
                        <img src={userSearchIcon} alt="" />
                      </span>
                      <span>
                        <strong>{labels.contactActions}</strong>
                        <small>{labels.contactActionsHint}</small>
                      </span>
                    </header>
                    <ul>
                      {model.contactActions.map((action) => {
                        const status = action.status ?? 'ready'
                        const statusText = action.statusLabel ?? (
                          status === 'pending'
                            ? labels.contactActionPending
                            : status === 'completed'
                              ? labels.contactActionCompleted
                              : labels.contactActionReady
                        )
                        return (
                          <li key={action.affordanceId} data-status={status}>
                            <button
                              type="button"
                              disabled={busy || status !== 'ready' || !onContactAction}
                              onClick={() => onContactAction?.(action.affordanceId)}
                            >
                              <span className="casebook-contact-actions__avatar" aria-hidden="true">
                                <img src={userSearchIcon} alt="" />
                              </span>
                              <span className="casebook-contact-actions__copy">
                                <strong>{action.label}</strong>
                                {action.description ? <small>{action.description}</small> : null}
                              </span>
                              <span className="casebook-contact-actions__meta">
                                {action.destinationLabel ? <small>{action.destinationLabel}</small> : null}
                                <b>{statusText}</b>
                              </span>
                              <img className="casebook-contact-actions__chevron" src={chevronRightIcon} alt="" aria-hidden="true" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </section>
                ) : null}
                {selectedEntry.findings && selectedEntry.findings.length > 0 ? (
                  <ul className="casebook-page__findings">
                    {selectedEntry.findings.map((finding, index) => (
                      <li key={index}><img src={checkIcon} alt="" aria-hidden="true" />{finding}</li>
                    ))}
                  </ul>
                ) : null}
                {selectedEntry.evidence && selectedEntry.evidence.length > 0 ? (
                  <footer>
                    {selectedEntry.evidence.map((evidence) => (
                      <button
                        type="button"
                        key={evidence.id}
                        className="detective-chip"
                        onClick={() => onOpenEvidence?.(evidence.id)}
                      >
                        <img className="casebook-evidence-link__mark" src={externalLinkIcon} alt="" aria-hidden="true" />
                        {evidence.label}
                        <span className="detective-sr-only"> — {labels.openEvidence}</span>
                      </button>
                    ))}
                  </footer>
                ) : null}
              </>
            ) : (
              <EmptyState title={labels.emptyNotes} />
            )}
          </article>
        </main>

        <aside className="casebook-inspector" aria-label={labels.casePlan}>
          {model.leads.length > 0 ? (
            <section className="casebook-leads" aria-label={labels.leads}>
              <header>
                <span className="casebook-leads__icon" aria-hidden="true"><img src={listTodoIcon} alt="" /></span>
                <div>
                  <strong>{labels.leads}</strong>
                  <small>{labels.openSteps(model.leads.length)}</small>
                </div>
              </header>
              <p>{labels.leadHint}</p>
              <ol>
                {model.leads.map((lead, index) => (
                  <li key={lead.id}>
                    <button
                      type="button"
                      data-surface={lead.surface}
                      onClick={() => onOpenLead?.(lead.surface)}
                      disabled={!onOpenLead}
                    >
                      <span className="casebook-leads__number" aria-hidden="true">{index + 1}</span>
                      <span className="casebook-leads__copy">
                        <span className="casebook-leads__surface">{surfaceLabel[lead.surface]}</span>
                        <strong>{lead.label}</strong>
                        {lead.costLabel ? <small>{lead.costLabel}</small> : null}
                      </span>
                      <img className="casebook-leads__chevron" src={chevronRightIcon} alt="" aria-hidden="true" />
                      <span className="detective-sr-only"> — {labels.openLead}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
          <section className="deduction-board" aria-labelledby={deductionsTitleId}>
            <div className="detective-section-title">
              <h3 id={deductionsTitleId}>{labels.deductions}</h3>
              <CountBadge value={model.deductions.length} label={labels.deductions} />
            </div>
            {model.deductions.length === 0 ? (
              <EmptyState title={labels.emptyDeductions} />
            ) : (
              <ul>
                {model.deductions.map((deduction) => (
                  <li key={deduction.id} data-status={deduction.status}>
                    <span className="deduction-board__pin" aria-hidden="true" />
                    <div>
                      <small>{statusLabel[deduction.status]}</small>
                      <h4>{deduction.title}</h4>
                      {deduction.summary ? (
                        <p className="deduction-board__summary">{deduction.summary}</p>
                      ) : null}
                      {deduction.result ? (
                        <div className="deduction-board__result">
                          <span className="deduction-board__result-label">
                            <img src={checkIcon} alt="" aria-hidden="true" />
                            {labels.result}
                          </span>
                          <p>{deduction.result}</p>
                        </div>
                      ) : null}
                      {deduction.supportLabel && !deduction.result ? (
                        <span className="deduction-board__support">{deduction.supportLabel}</span>
                      ) : null}
                    </div>
                    {deduction.status === 'ready' ? (
                      <button
                        type="button"
                        className="detective-button"
                        disabled={busy || !onAttemptDeduction}
                        onClick={() => onAttemptDeduction?.(deduction.id)}
                      >
                        {labels.testDeduction}
                        {deduction.costLabel ? <small>{deduction.costLabel}</small> : null}
                      </button>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </AppScaffold>
  )
}
