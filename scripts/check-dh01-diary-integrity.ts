#!/usr/bin/env node

/**
 * Immutable diary guard for DH-01.
 *
 * The surviving diary text is canon and must stay byte-identical across the
 * runtime YAML, the authored public content and the generated public bundle.
 * Days 1–3 originals are not preserved and must never be filled in.
 */
import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

import { parseDocument } from 'yaml'

import {
  DH01_DIARY_DAY4_TEXT,
  DH01_DIARY_POSTSCRIPT,
  DH01_RUNTIME_EVIDENCE_IDS,
  dh01Content,
} from '../src/krp/dh01-content'

const projectRoot = resolve(import.meta.dirname, '..')

let caseSlug: string | undefined
for (const entry of await readdir(join(projectRoot, 'cases'), { withFileTypes: true })) {
  if (!entry.isDirectory()) continue
  const candidate = await readFile(join(projectRoot, 'cases', entry.name, 'case.yml'), 'utf8')
  if (candidate.includes('  edward_diary:\n')) {
    caseSlug = entry.name
    break
  }
}
if (!caseSlug) throw new Error('Could not locate the case package containing edward_diary.')
const caseRelativePath = `cases/${caseSlug}/case.yml`

const EXPECTED_DAY4 = [
  'ДЕНЬ 4 · 5 НОЯБРЯ',
  'Это моя последняя запись.',
  'Уцелели только файлы на моём компьютере. Я опубликовал их на своей странице в интернете.',
  'Ребята, скачайте архив. Вам предстоит выяснить, кто украл Бузинную палочку и где она сейчас.',
  'Они уже здесь. Я слышу шаги...',
  '— Эдвард Кросс, K-041',
].join('\n')

const EXPECTED_POSTSCRIPT = 'ВЫ МЕНЯ НЕ НАЙДЁТЕ.'
const EXPECTED_YAML_BLOCK_SHA256 = '0e37b6cee5d512fe765c021a9b9b2a6d7bd2f16687119ecde915800bc828aaf7'
const EXPECTED_CONTENT_DIARY_OBJECT_SHA256 = '561f1f0e52cca920ed01c6a8024875212e7418daa7e87a4508a003079ddb88fe'
const EXPECTED_DAY4_CONSTANT_SHA256 = 'e053a60883f46ca78c4887334c8dbaf4e1d98a2dfae81f366a38f2499275decb'

const failures: string[] = []

function check(condition: unknown, message: string): void {
  if (!condition) failures.push(message)
}

function sha256(value: string): string {
  return createHash('sha256').update(value).digest('hex')
}

function requireString(value: unknown, label: string): string {
  if (typeof value !== 'string') {
    throw new Error(`${label} must be a string.`)
  }
  return value
}

function requireRecord(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${label} must be a mapping.`)
  }
  return value as Record<string, unknown>
}

// 1. Authored constants in dh01-content.ts.
check(DH01_DIARY_DAY4_TEXT === EXPECTED_DAY4, 'DH01_DIARY_DAY4_TEXT differs from the canon day 4 text.')
check(DH01_DIARY_POSTSCRIPT === EXPECTED_POSTSCRIPT, 'DH01_DIARY_POSTSCRIPT differs from the canon postscript.')

const contentSource = await readFile(join(projectRoot, 'src/krp/dh01-content.ts'), 'utf8')
const day4ConstantStart = contentSource.indexOf('export const DH01_DIARY_DAY4_TEXT')
const day4ConstantEnd = contentSource.indexOf('export const DH01_DIARY_POSTSCRIPT')
check(day4ConstantStart >= 0 && day4ConstantEnd > day4ConstantStart, 'Day 4 constant block was not found in dh01-content.ts.')
if (day4ConstantStart >= 0 && day4ConstantEnd > day4ConstantStart) {
  const day4ConstantBlock = contentSource.slice(day4ConstantStart, day4ConstantEnd)
  check(
    sha256(day4ConstantBlock) === EXPECTED_DAY4_CONSTANT_SHA256,
    'The Day 4 constant source block changed (hash mismatch).',
  )
}

// 2. Authored diary object in dh01-content.ts (exact baseline object).
const diaryObjectStart = contentSource.indexOf('const diary: DiaryViewModel = {')
const diaryObjectEnd = contentSource.indexOf('\nconst ru: Dh01Content = {', diaryObjectStart)
check(diaryObjectStart >= 0 && diaryObjectEnd > diaryObjectStart, 'Diary object was not found in dh01-content.ts.')
if (diaryObjectStart >= 0 && diaryObjectEnd > diaryObjectStart) {
  const diaryObject = contentSource.slice(diaryObjectStart, diaryObjectEnd)
  check(
    sha256(diaryObject) === EXPECTED_CONTENT_DIARY_OBJECT_SHA256,
    'The authored diary object changed (hash mismatch).',
  )
}

// 3. Parsed authoring content used by the workspace.
const content = dh01Content.ru
check(dh01Content.en === dh01Content.ru, 'The English content slot must mirror the authored Russian content.')
check(content.diary.id === 'diary-k-041', 'Diary id must remain diary-k-041.')
check(content.diary.title === 'Личный дневник Эдварда Кросса — K-041', 'Diary title changed.')
check(content.diary.days.length === 4, 'Diary must contain exactly four day entries.')
const expectedDays = [
  ['ДЕНЬ 1', '2 ноября', '1'],
  ['ДЕНЬ 2', '3 ноября', '2'],
  ['ДЕНЬ 3', '4 ноября', '3'],
] as const
for (const [index, [day, date, dayNumber]] of expectedDays.entries()) {
  const entry = content.diary.days[index]
  check(entry?.day === day, `Diary day ${dayNumber} label changed.`)
  check(entry?.date === date, `Diary day ${dayNumber} date changed.`)
  check(entry?.text === '', `Diary day ${dayNumber} must not be fabricated; its text must stay empty.`)
  check(
    entry?.note === `Оригинал записи не сохранился и в архив не поступил. Содержание дня ${dayNumber} по имеющимся материалам не восстанавливается.`,
    `Diary day ${dayNumber} missing-original note changed.`,
  )
}
const day4 = content.diary.days[3]
check(day4?.day === 'ДЕНЬ 4', 'Diary day 4 label changed.')
check(day4?.date === '5 ноября', 'Diary day 4 date changed.')
check(day4?.text === EXPECTED_DAY4, 'Diary day 4 text in dh01Content differs from canon.')
check(day4?.note === undefined, 'Diary day 4 must not carry a missing-original note.')
check(content.diary.postscript === EXPECTED_POSTSCRIPT, 'Diary postscript in dh01Content differs from canon.')
check(
  content.diary.postscriptNote?.includes('другой ручкой') === true
    && content.diary.postscriptNote?.includes('не установлен') === true,
  'Diary postscript note must state that it is in another hand and its author is unidentified.',
)
check(
  content.records.some(({ id, diary }) => id === 'edward_diary' && diary === content.diary),
  'The edward_diary archive record must embed the same immutable diary object.',
)

// 4. Runtime YAML evidence block.
const yamlSource = await readFile(join(projectRoot, caseRelativePath), 'utf8')
const yamlBlockStart = yamlSource.indexOf('  edward_diary:\n')
check(yamlBlockStart >= 0, `edward_diary evidence block was not found in ${caseRelativePath}.`)
if (yamlBlockStart >= 0) {
  const rest = yamlSource.slice(yamlBlockStart)
  const nextEvidence = rest.slice(1).search(/\n  [a-z0-9_]+:\n/u)
  const yamlBlock = (nextEvidence >= 0 ? rest.slice(0, nextEvidence + 1) : rest).trimEnd()
  check(
    sha256(yamlBlock) === EXPECTED_YAML_BLOCK_SHA256,
    'The edward_diary YAML block changed (hash mismatch).',
  )
}

const yamlDocument = parseDocument(yamlSource, { uniqueKeys: true })
if (yamlDocument.errors.length > 0) {
  throw new Error(`${caseRelativePath} parse errors: ${yamlDocument.errors.map(({ message }) => message).join('; ')}`)
}
const yamlData = requireRecord(yamlDocument.toJS({ maxAliasCount: 0 }), `${caseRelativePath}`)
const yamlEvidence = requireRecord(requireRecord(yamlData.evidence, 'case.yml evidence').edward_diary, 'case.yml edward_diary')
const yamlPresentation = requireRecord(yamlEvidence.presentation, 'case.yml edward_diary.presentation')
const yamlFindings = requireRecord(yamlPresentation.findings, 'case.yml edward_diary.presentation.findings')
const yamlReports = requireRecord(yamlEvidence.reports, 'case.yml edward_diary.reports')
check(yamlPresentation.title === 'Личный дневник Эдварда Кросса — K-041', 'YAML diary title changed.')
check(yamlFindings.day4 === EXPECTED_DAY4, 'YAML findings.day4 differs from canon.')
check(yamlReports.day4 === EXPECTED_DAY4, 'YAML reports.day4 differs from canon.')
check(yamlFindings.postscript === 'Приписка другой ручкой: «ВЫ МЕНЯ НЕ НАЙДЁТЕ.»', 'YAML findings.postscript differs from canon.')
check(yamlReports.postscript === EXPECTED_POSTSCRIPT, 'YAML reports.postscript differs from canon.')
check(
  requireString(yamlPresentation.description, 'YAML diary description')
    .includes('десятого года после окончания Второй магической войны'),
  'YAML diary description must use the canon chronology (tenth year after the Second Wizarding War).',
)
check(
  requireString(yamlPresentation.description, 'YAML diary description').includes('Сохранилась только последняя запись'),
  'YAML diary description must state that only the last entry survived.',
)

// 5. Generated public runtime bundle.
const runtimePath = join(projectRoot, 'public/generated', `${caseSlug}.runtime.json`)
const runtime = requireRecord(JSON.parse(await readFile(runtimePath, 'utf8')), 'public runtime bundle')
const kernelIr = requireRecord(runtime.kernelIr, 'runtime kernelIr')
const capabilityState = requireRecord(requireRecord(kernelIr.initial, 'runtime kernelIr.initial').capabilityState, 'runtime capabilityState')
const investigation = requireRecord(capabilityState['investigation@1'], 'runtime investigation@1')
const runtimeEvidence = requireRecord(investigation.evidence, 'runtime investigation@1.evidence')
const runtimeDiary = requireRecord(runtimeEvidence.edward_diary, 'runtime evidence.edward_diary')
const runtimePresentation = requireRecord(runtimeDiary.presentation, 'runtime edward_diary.presentation')
const runtimeFindings = requireRecord(runtimePresentation.findings, 'runtime edward_diary findings')
check(runtimePresentation.title === 'Личный дневник Эдварда Кросса — K-041', 'Runtime diary title changed.')
check(runtimeFindings.day4 === EXPECTED_DAY4, 'Runtime findings.day4 differs from canon.')
check(runtimeFindings.postscript === 'Приписка другой ручкой: «ВЫ МЕНЯ НЕ НАЙДЁТЕ.»', 'Runtime findings.postscript differs from canon.')

const runtimeContexts = requireRecord(requireRecord(kernelIr.initial, 'runtime kernelIr.initial').assertions, 'runtime assertions').contexts
const rawDiaryAssertions = requireRecord(runtimeContexts, 'runtime assertion contexts')['source:edward_diary']
const diaryAssertions: unknown[] = Array.isArray(rawDiaryAssertions) ? rawDiaryAssertions : []
check(diaryAssertions.length >= 3, 'Runtime source:edward_diary assertions are missing.')
const day4Assertion = diaryAssertions.find((entry) => requireRecord(entry, 'diary assertion').id === 'source:edward_diary.day4')
check(requireRecord(day4Assertion, 'runtime day4 assertion').value === EXPECTED_DAY4, 'Runtime day4 assertion differs from canon.')
const postscriptAssertion = diaryAssertions.find((entry) => requireRecord(entry, 'diary assertion').id === 'source:edward_diary.postscript')
check(
  requireRecord(postscriptAssertion, 'runtime postscript assertion').value === EXPECTED_POSTSCRIPT,
  'Runtime postscript assertion differs from canon.',
)

const runtimeEvidenceIds = Object.keys(runtimeEvidence)
const expectedRuntimeIds = [...DH01_RUNTIME_EVIDENCE_IDS]
const missingRuntimeIds = expectedRuntimeIds.filter((id) => !runtimeEvidenceIds.includes(id))
check(missingRuntimeIds.length === 0, `Public runtime is missing evidence ids: ${missingRuntimeIds.join(', ')}`)

const recordIds = content.records.map(({ id }) => id)
check(new Set(recordIds).size === recordIds.length, 'Duplicate record ids in dh01Content.records.')
const missingAuthoredRuntimeRecords = expectedRuntimeIds.filter((id) => !recordIds.includes(id))
check(
  missingAuthoredRuntimeRecords.length === 0,
  `dh01Content.records is missing runtime record ids: ${missingAuthoredRuntimeRecords.join(', ')}`,
)

if (failures.length > 0) {
  console.error('DH-01 diary/integrity check FAILED:')
  for (const failure of failures) console.error(` - ${failure}`)
  process.exit(1)
}

console.log('PASS DH-01 diary/integrity check')
console.log(`  YAML block sha256: ${EXPECTED_YAML_BLOCK_SHA256}`)
console.log(`  diary object sha256: ${EXPECTED_CONTENT_DIARY_OBJECT_SHA256}`)
console.log(`  day 4 constant sha256: ${EXPECTED_DAY4_CONSTANT_SHA256}`)
console.log(`  runtime evidence: ${runtimeEvidenceIds.length} ids (${DH01_RUNTIME_EVIDENCE_IDS.size} expected)`)
console.log(`  authored records: ${recordIds.length} (${DH01_RUNTIME_EVIDENCE_IDS.size} runtime + ${recordIds.length - DH01_RUNTIME_EVIDENCE_IDS.size} always-available)`)
