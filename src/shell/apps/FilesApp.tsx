import { useEffect, useId, useState } from 'react'
import arrowLeftIcon from 'lucide-static/icons/arrow-left.svg'
import arrowRightIcon from 'lucide-static/icons/arrow-right.svg'
import checkIcon from 'lucide-static/icons/check.svg'
import checkCircleIcon from 'lucide-static/icons/circle-check.svg'
import circleDotIcon from 'lucide-static/icons/circle-dot.svg'
import clockIcon from 'lucide-static/icons/clock-3.svg'
import columnsIcon from 'lucide-static/icons/columns-3.svg'
import eyeIcon from 'lucide-static/icons/eye.svg'
import fileAudioIcon from 'lucide-static/icons/file-audio.svg'
import fileIcon from 'lucide-static/icons/file.svg'
import fileTextIcon from 'lucide-static/icons/file-text.svg'
import fileVideoIcon from 'lucide-static/icons/file-video.svg'
import folderIcon from 'lucide-static/icons/folder.svg'
import folderOpenIcon from 'lucide-static/icons/folder-open.svg'
import imageIcon from 'lucide-static/icons/image.svg'
import infoIcon from 'lucide-static/icons/info.svg'
import laptopIcon from 'lucide-static/icons/laptop.svg'
import layoutGridIcon from 'lucide-static/icons/layout-grid.svg'
import listIcon from 'lucide-static/icons/list.svg'
import scanEyeIcon from 'lucide-static/icons/scan-eye.svg'
import searchIcon from 'lucide-static/icons/search.svg'
import tagIcon from 'lucide-static/icons/tag.svg'

import { localeTag, useUiCopy, useUiLocale, type AppLocale } from '../../ui-locale'
import { AffordanceTray, CountBadge, EmptyState } from './shared'
import type { AuthorizedAssetViewModel, FileStatus, FilesViewModel } from './types'
import './finder-realistic.css'

export interface FilesLabels {
  readonly title: string
  readonly eyebrow: string
  readonly files: string
  readonly noFiles: string
  readonly noSearchResults: string
  readonly selectFile: string
  readonly new: string
  readonly observed: string
  readonly inspect: string
  readonly openAsset: string
  readonly details: string
  readonly favorites: string
  readonly locations: string
  readonly tags: string
  readonly recents: string
  readonly caseArchive: string
  readonly computer: string
  readonly search: string
  readonly nameColumn: string
  readonly kindColumn: string
  readonly receivedColumn: string
  readonly statusColumn: string
  readonly preview: string
  readonly findings: string
  readonly information: string
  readonly quickActions: string
  readonly item: string
  readonly itemCount: (count: number) => string
  readonly detective: string
  readonly listView: string
  readonly recordActions: string
  readonly finderSidebar: string
  readonly noPreview: string
  readonly documentText: string
  readonly links: string
  readonly archive: string
  readonly diaryDays: string
  readonly diaryNotPreserved: string
  readonly diaryPostscript: string
  readonly assetKinds: Readonly<Record<AuthorizedAssetViewModel['kind'], string>>
}

const LABELS: Readonly<Record<AppLocale, FilesLabels>> = {
  tr: {
    title: 'Finder', eyebrow: 'Vaka arşivi', files: 'Kanıtlar', noFiles: 'Bu klasörde henüz kanıt yok.',
    noSearchResults: 'Aramanızla eşleşen bir dosya yok.', selectFile: 'Önizlemek için bir dosya seçin.',
    new: 'Yeni', observed: 'İncelendi', inspect: 'İnceleme iste', openAsset: 'Aç', details: 'Kanıt bilgileri',
    favorites: 'Favoriler', locations: 'Konumlar', tags: 'Etiketler', recents: 'Son Kullanılanlar',
    caseArchive: 'Vaka Arşivi', computer: 'Dedektif’in Mac’i', search: 'Kanıtlarda ara', nameColumn: 'Ad',
    kindColumn: 'Tür', receivedColumn: 'Eklenme', statusColumn: 'Durum', preview: 'Önizleme',
    findings: 'İnceleme Bulguları', information: 'Bilgi', quickActions: 'Hızlı İşlemler', item: 'öğe',
    itemCount: (count) => `${count} öğe`, detective: 'Dedektif', listView: 'Liste görünümü',
    recordActions: 'Kayıt işlemleri', finderSidebar: 'Finder kenar çubuğu', noPreview: 'Önizleme yok',
    documentText: 'Belge metni', links: 'İlgili materyaller', archive: 'Arşivde', diaryDays: 'Günlük günleri',
    diaryNotPreserved: 'Kayıt korunmadı', diaryPostscript: 'Ek not',
    assetKinds: { image: 'Görsel', audio: 'Ses kaydı', video: 'Video', document: 'Belge', file: 'Dosya' },
  },
  en: {
    title: 'Finder', eyebrow: 'Case archive', files: 'Evidence', noFiles: 'No evidence in this folder yet.',
    noSearchResults: 'No files match your search.', selectFile: 'Select a file to preview it.',
    new: 'New', observed: 'Reviewed', inspect: 'Request review', openAsset: 'Open', details: 'Evidence information',
    favorites: 'Favorites', locations: 'Locations', tags: 'Tags', recents: 'Recents', caseArchive: 'Case Archive',
    computer: "Detective's Mac", search: 'Search evidence', nameColumn: 'Name', kindColumn: 'Kind',
    receivedColumn: 'Added', statusColumn: 'Status', preview: 'Preview', findings: 'Review Findings',
    information: 'Information', quickActions: 'Quick Actions', item: 'item',
    itemCount: (count) => `${count} ${count === 1 ? 'item' : 'items'}`, detective: 'Detective', listView: 'List view',
    recordActions: 'Record actions', finderSidebar: 'Finder sidebar', noPreview: 'No preview',
    documentText: 'Document text', links: 'Related materials', archive: 'Archived', diaryDays: 'Diary days',
    diaryNotPreserved: 'Record not preserved', diaryPostscript: 'Postscript',
    assetKinds: { image: 'Image', audio: 'Audio recording', video: 'Video', document: 'Document', file: 'File' },
  },
  ru: {
    title: 'Finder', eyebrow: 'Архив дел', files: 'Документы дела', noFiles: 'В архиве дела пока нет документов.',
    noSearchResults: 'Ни один документ не соответствует поиску.', selectFile: 'Выберите документ для просмотра.',
    new: 'Новое', observed: 'Проверено', inspect: 'Запросить проверку', openAsset: 'Открыть', details: 'Сведения о документе',
    favorites: 'Избранное', locations: 'Расположение', tags: 'Метки', recents: 'Недавние', caseArchive: 'Архив дела',
    computer: 'Компьютер K-041', search: 'Поиск по документам', nameColumn: 'Название', kindColumn: 'Источник',
    receivedColumn: 'Получено', statusColumn: 'Статус', preview: 'Просмотр', findings: 'Результаты проверки',
    information: 'Реквизиты', quickActions: 'Действия с документом', item: 'документ',
    itemCount: (count) => `${count} ${count === 1 ? 'документ' : count < 5 ? 'документа' : 'документов'}`, detective: 'КРП', listView: 'Вид списка',
    recordActions: 'Действия с документами', finderSidebar: 'Боковая панель Finder', noPreview: 'Предпросмотр недоступен',
    documentText: 'Текст документа', links: 'Связанные материалы', archive: 'В архиве', diaryDays: 'Дни дневника',
    diaryNotPreserved: 'Запись не сохранилась', diaryPostscript: 'Приписка',
    assetKinds: { image: 'Изображение', audio: 'Звукозапись', video: 'Видео', document: 'Документ', file: 'Файл' },
  },
}

export interface FilesAppProps {
  readonly model: FilesViewModel
  readonly labels?: Partial<FilesLabels>
  readonly onSelectRecord?: (recordId: string) => void
  readonly onInspectRecord?: (recordId: string) => void
  readonly onOpenAsset?: (assetId: string) => void
  readonly onOpenLink?: (linkId: string) => void
  readonly onAffordance?: (affordanceId: string) => void
  readonly busy?: boolean
}

type FinderFilter = 'all' | 'recent' | FileStatus

function FinderFileIcon({ asset }: { readonly asset?: AuthorizedAssetViewModel }) {
  const kind = asset?.kind ?? 'file'
  const previewUrl = asset?.thumbnailUrl ?? (kind === 'image' ? asset?.deliveryUrl : undefined)
  const kindIcon = {
    image: imageIcon,
    audio: fileAudioIcon,
    video: fileVideoIcon,
    document: fileTextIcon,
    file: fileIcon,
  }[kind]

  return (
    <span className={`finder-file-icon finder-file-icon--${kind} ${previewUrl ? 'has-thumbnail' : ''}`.trim()} aria-hidden="true">
      <img src={previewUrl ?? kindIcon} alt="" loading="lazy" />
    </span>
  )
}

function finderPreviewUrl(asset: AuthorizedAssetViewModel): string | undefined {
  return asset.thumbnailUrl ?? (asset.kind === 'image' ? asset.deliveryUrl : undefined)
}

function hasFinderPreview(asset: AuthorizedAssetViewModel): boolean {
  return Boolean(
    finderPreviewUrl(asset)
    || ((asset.kind === 'audio' || asset.kind === 'video') && asset.deliveryUrl),
  )
}

function FinderAssetPreview({
  asset,
  labels,
  onOpen,
}: {
  readonly asset: AuthorizedAssetViewModel
  readonly labels: FilesLabels
  readonly onOpen?: (assetId: string) => void
}) {
  const previewUrl = finderPreviewUrl(asset)
  const hasPreview = hasFinderPreview(asset)
  const kindLabel = labels.assetKinds[asset.kind]

  return (
    <figure className={`detective-asset ${hasPreview ? '' : 'is-previewless'}`.trim()}>
      {hasPreview ? (
        <div className="detective-asset__preview">
          {previewUrl ? (
            <img src={previewUrl} alt={asset.description ?? asset.label} loading="lazy" />
          ) : asset.kind === 'audio' && asset.deliveryUrl ? (
            <audio controls preload="metadata" src={asset.deliveryUrl} aria-label={asset.label} />
          ) : asset.kind === 'video' && asset.deliveryUrl ? (
            <video controls preload="metadata" src={asset.deliveryUrl} aria-label={asset.label} />
          ) : null}
        </div>
      ) : null}
      <figcaption>
        <span>
          <strong>{asset.label}</strong>
          <small>{asset.durationLabel ?? kindLabel}</small>
        </span>
        {onOpen ? (
          <button type="button" className="detective-button detective-button--quiet" onClick={() => onOpen(asset.id)}>
            {labels.openAsset}
          </button>
        ) : asset.kind === 'document' || asset.kind === 'file' ? (
          <small>{labels.noPreview}</small>
        ) : null}
      </figcaption>
    </figure>
  )
}

function SidebarIcon({ kind }: { readonly kind: 'clock' | 'folder' | 'computer' | 'tag' }) {
  const source = { clock: clockIcon, folder: folderIcon, computer: laptopIcon, tag: tagIcon }[kind]
  return <img className={`finder-sidebar-icon finder-sidebar-icon--${kind}`} src={source} alt="" aria-hidden="true" />
}

function StatusIcon({ status }: { readonly status: FileStatus }) {
  return <img src={status === 'new' ? circleDotIcon : checkCircleIcon} alt="" aria-hidden="true" />
}

export function FilesApp({
  model,
  labels: labelOverrides,
  onSelectRecord,
  onInspectRecord,
  onOpenAsset,
  onOpenLink,
  onAffordance,
  busy = false,
}: FilesAppProps) {
  const listTitleId = useId()
  const [filter, setFilter] = useState<FinderFilter>('all')
  const [query, setQuery] = useState('')
  const [diaryDayByRecord, setDiaryDayByRecord] = useState<Record<string, number>>({})
  const locale = useUiLocale()
  const labels = { ...useUiCopy(LABELS), ...labelOverrides }
  const runtimeRecordIds = new Set(model.records.map(({ id }) => id))
  const allRecords = [...model.records, ...(model.specialRecords ?? [])]
  const newCount = model.records.filter(({ status }) => status === 'new').length
  const observedCount = model.records.length - newCount
  const normalizedQuery = query.trim().toLocaleLowerCase(localeTag(locale))
  const visibleRecords = allRecords.filter((record) => {
    const runtime = runtimeRecordIds.has(record.id)
    if ((filter === 'new' || filter === 'observed') && (!runtime || record.status !== filter)) return false
    if (!normalizedQuery) return true
    return [record.title, record.sourceLabel, record.receivedLabel, record.summary, record.body]
      .filter(Boolean)
      .some((value) => value?.toLocaleLowerCase(localeTag(locale)).includes(normalizedQuery))
  })
  const selected = visibleRecords.find(({ id }) => id === model.selectedRecordId)
    ?? visibleRecords[0]
  const selectedIsRuntime = selected ? runtimeRecordIds.has(selected.id) : false
  const selectedHasPreview = selected?.assets.some(hasFinderPreview) ?? false
  const selectedDiary = selected?.diary
  const selectedDiaryDay = selectedDiary
    ? (() => {
      const stored = diaryDayByRecord[selected.id]
      if (stored !== undefined && stored < selectedDiary.days.length) return stored
      const saved = selectedDiary.days.findIndex(({ text }) => text.trim().length > 0)
      return saved >= 0 ? saved : Math.max(0, selectedDiary.days.length - 1)
    })()
    : 0
  const activeDiaryDay = selectedDiary ? selectedDiary.days[selectedDiaryDay] : undefined
  const statusText = (record: { id: string; status: FileStatus }) => {
    if (!runtimeRecordIds.has(record.id)) return labels.archive
    return record.status === 'new' ? labels.new : labels.observed
  }
  const statusClass = (record: { id: string; status: FileStatus }) => (
    runtimeRecordIds.has(record.id) ? record.status : 'archive'
  )

  // A document opened from another app (link, desktop icon, evidence rail) must
  // stay visible even when the current sidebar filter or search would hide it.
  useEffect(() => {
    if (!model.selectedRecordId) return
    const target = allRecords.find(({ id }) => id === model.selectedRecordId)
    if (!target) return
    const runtime = runtimeRecordIds.has(target.id)
    if ((filter === 'new' || filter === 'observed') && (!runtime || target.status !== filter)) {
      setFilter('all')
    }
    if (query.trim()) setQuery('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model.selectedRecordId])

  return (
    <section className="detective-app files-app finder-app" aria-label={labels.title}>
      <div className="finder-app__chrome">
        <header className="finder-toolbar">
          <div className="finder-toolbar__navigation" aria-hidden="true">
            <img src={arrowLeftIcon} alt="" />
            <img src={arrowRightIcon} alt="" />
          </div>

          <div className="finder-toolbar__location">
            <img className="finder-folder" src={folderOpenIcon} alt="" aria-hidden="true" />
            <span>
              <strong>{labels.files}</strong>
              <small>{labels.detective} › {labels.caseArchive} › {labels.files}</small>
            </span>
          </div>

          <div className="finder-view-switcher" aria-label={labels.listView}>
            <span aria-hidden="true"><img src={layoutGridIcon} alt="" /></span>
            <span className="is-active" aria-hidden="true"><img src={listIcon} alt="" /></span>
            <span aria-hidden="true"><img src={columnsIcon} alt="" /></span>
          </div>

          <label className="finder-search">
            <img className="finder-search__icon" src={searchIcon} alt="" aria-hidden="true" />
            <span className="detective-sr-only">{labels.search}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder={labels.search}
            />
          </label>
        </header>

        <AffordanceTray
          actions={model.affordances}
          label={labels.recordActions}
          busy={busy}
          onAction={onAffordance}
        />
      </div>

      <div className="finder-app__workspace">
        <aside className="finder-sidebar" aria-label={labels.finderSidebar}>
          <section>
            <h3>{labels.favorites}</h3>
            <button type="button" onClick={() => setFilter('recent')} aria-pressed={filter === 'recent'}>
              <SidebarIcon kind="clock" />
              <span>{labels.recents}</span>
              <small>{allRecords.length}</small>
            </button>
            <button type="button" onClick={() => setFilter('all')} aria-pressed={filter === 'all'}>
              <SidebarIcon kind="folder" />
              <span>{labels.files}</span>
              <small>{allRecords.length}</small>
            </button>
          </section>

          <section>
            <h3>{labels.locations}</h3>
            <div className="finder-sidebar__location">
              <SidebarIcon kind="computer" />
              <span>{labels.computer}</span>
            </div>
            <div className="finder-sidebar__location is-current">
              <SidebarIcon kind="folder" />
              <span>{labels.caseArchive}</span>
              <img className="finder-sidebar__current-icon" src={circleDotIcon} alt="" aria-hidden="true" />
            </div>
          </section>

          <section>
            <h3>{labels.tags}</h3>
            <button type="button" onClick={() => setFilter('new')} aria-pressed={filter === 'new'}>
              <SidebarIcon kind="tag" />
              <span>{labels.new}</span>
              <small>{newCount}</small>
            </button>
            <button type="button" onClick={() => setFilter('observed')} aria-pressed={filter === 'observed'}>
              <SidebarIcon kind="tag" />
              <span>{labels.observed}</span>
              <small>{observedCount}</small>
            </button>
          </section>
        </aside>

        <section className="finder-file-list" aria-labelledby={listTitleId}>
          <div className="finder-file-list__summary">
            <h3 id={listTitleId}>{labels.files}</h3>
            <span>{labels.itemCount(visibleRecords.length)}</span>
          </div>

          <div className="finder-file-list__columns" aria-hidden="true">
            <span>{labels.nameColumn}</span>
            <span>{labels.kindColumn}</span>
            <span>{labels.receivedColumn}</span>
            <span>{labels.statusColumn}</span>
          </div>

          {allRecords.length === 0 ? (
            <EmptyState title={labels.noFiles} />
          ) : visibleRecords.length === 0 ? (
            <EmptyState title={labels.noSearchResults} />
          ) : (
            <ul>
              {visibleRecords.map((record) => {
                const active = record.id === selected?.id
                const firstAsset = record.assets[0]
                return (
                  <li key={record.id}>
                    <button
                      type="button"
                      className={active ? 'is-active' : undefined}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => onSelectRecord?.(record.id)}
                    >
                      <span className="finder-file-list__name">
                        <FinderFileIcon asset={firstAsset} />
                        <strong>{record.title}</strong>
                      </span>
                      <span className="finder-file-list__kind">{record.sourceLabel ?? labels.details}</span>
                      <span className="finder-file-list__received">{record.receivedLabel ?? '—'}</span>
                      <span className={`finder-status finder-status--${statusClass(record)}`}>
                        {runtimeRecordIds.has(record.id)
                          ? <StatusIcon status={record.status} />
                          : <img src={infoIcon} alt="" aria-hidden="true" />}
                        {statusText(record)}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          <footer>
            <span>{labels.itemCount(visibleRecords.length)}</span>
            {newCount > 0 ? <span><CountBadge value={newCount} label={labels.new} /> {labels.new.toLocaleLowerCase(localeTag(locale))}</span> : null}
          </footer>
        </section>

        <article className="finder-inspector" aria-live="polite">
          {selected ? (
            <>
              <header className="finder-inspector__header">
                <p>
                  <img src={selectedHasPreview ? eyeIcon : infoIcon} alt="" aria-hidden="true" />
                  <span>{selectedHasPreview ? labels.preview : labels.details}</span>
                </p>
                <FinderFileIcon asset={selected.assets[0]} />
                <h3>{selected.title}</h3>
                <span className={`finder-status finder-status--${statusClass(selected)}`}>
                  {selectedIsRuntime
                    ? <StatusIcon status={selected.status} />
                    : <img src={infoIcon} alt="" aria-hidden="true" />}
                  {statusText(selected)}
                </span>
              </header>

              {selected.assets.length > 0 ? (
                <div className="finder-inspector__assets">
                  {selected.assets.map((asset) => (
                    <FinderAssetPreview
                      key={asset.id}
                      asset={asset}
                      labels={labels}
                      onOpen={onOpenAsset}
                    />
                  ))}
                </div>
              ) : null}

              {selected.summary ? <p className="finder-inspector__summary">{selected.summary}</p> : null}

              {selected.body ? (
                <section className="finder-inspector__body" aria-label={labels.documentText}>
                  <h4>{labels.documentText}</h4>
                  <div>
                    {selected.body.split(/\n{2,}/).map((block, index) => (
                      <p key={index}>{block}</p>
                    ))}
                  </div>
                </section>
              ) : null}

              {selectedDiary ? (
                <section className="finder-inspector__diary" aria-label={selectedDiary.title}>
                  <h4>{selectedDiary.title}</h4>
                  <nav className="finder-diary__days" aria-label={labels.diaryDays}>
                    {selectedDiary.days.map((day, index) => (
                      <button
                        key={`${day.day}:${day.date}`}
                        type="button"
                        className={index === selectedDiaryDay ? 'is-active' : undefined}
                        aria-pressed={index === selectedDiaryDay}
                        onClick={() => {
                          if (!selected) return
                          setDiaryDayByRecord((current) => ({ ...current, [selected.id]: index }))
                        }}
                      >
                        <strong>{day.day}</strong>
                        <small>{day.date}</small>
                      </button>
                    ))}
                  </nav>
                  {activeDiaryDay ? (
                    activeDiaryDay.text.trim().length > 0 ? (
                      <div className="finder-diary__text">
                        {activeDiaryDay.text.split('\n').map((line, index) => (
                          <p key={index} className={index === 0 ? 'finder-diary__day-line' : undefined}>{line}</p>
                        ))}
                      </div>
                    ) : (
                      <div className="finder-diary__missing" role="note">
                        <strong>{labels.diaryNotPreserved}</strong>
                        {activeDiaryDay.note ? <p>{activeDiaryDay.note}</p> : null}
                      </div>
                    )
                  ) : null}
                  {selectedDiary.postscript ? (
                    <aside className="finder-diary__postscript" aria-label={labels.diaryPostscript}>
                      <small>{labels.diaryPostscript}</small>
                      <p>{selectedDiary.postscript}</p>
                      {selectedDiary.postscriptNote ? <span>{selectedDiary.postscriptNote}</span> : null}
                    </aside>
                  ) : null}
                </section>
              ) : null}

              {selected.links && selected.links.length > 0 ? (
                <section className="finder-inspector__links" aria-label={labels.links}>
                  <h4>{labels.links}</h4>
                  <div>
                    {selected.links.map((link) => (
                      <button
                        key={`${selected.id}:${link.id}:${link.label}`}
                        type="button"
                        className="detective-chip"
                        disabled={!onOpenLink}
                        onClick={() => onOpenLink?.(link.id)}
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                </section>
              ) : null}

              {selected.findings && selected.findings.length > 0 ? (
                <section className="finder-inspector__findings" aria-label={labels.findings}>
                  <h4>{labels.findings}</h4>
                  <ul>
                    {selected.findings.map((finding, index) => (
                      <li key={index}><img src={checkIcon} alt="" aria-hidden="true" /><span>{finding}</span></li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {selected.metadata && selected.metadata.length > 0 ? (
                <section className="finder-inspector__information">
                  <h4>{labels.information}</h4>
                  <dl>
                    {selected.metadata.map((item) => (
                      <div key={`${item.label}:${item.value}`}>
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ) : null}

              {selectedIsRuntime ? (
                <section className="finder-inspector__quick-actions">
                  <h4>{labels.quickActions}</h4>
                  <button
                    type="button"
                    disabled={busy || !onInspectRecord || selected.status === 'observed'}
                    onClick={() => onInspectRecord?.(selected.id)}
                  >
                    <img src={scanEyeIcon} alt="" aria-hidden="true" />
                    {selected.status === 'observed' ? labels.observed : labels.inspect}
                  </button>
                </section>
              ) : null}
            </>
          ) : (
            <EmptyState title={labels.selectFile} />
          )}
        </article>
      </div>
    </section>
  )
}
