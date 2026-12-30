import type {
  DiaryViewModel,
  EvidenceLinkViewModel,
  FileRecordViewModel,
} from '../../shell/apps/types'

export const dh01Link = (id: string, label: string): EvidenceLinkViewModel => ({ id, label })

export const dh01Meta = (...items: readonly (readonly [string, string])[]) => (
  items.map(([label, value]) => ({ label, value }))
)

export function dh01Record(
  id: string,
  title: string,
  summary: string,
  options: {
    readonly sourceLabel?: string
    readonly receivedLabel?: string
    readonly body?: string
    readonly diary?: DiaryViewModel
    readonly metadata?: readonly { readonly label: string; readonly value: string }[]
    readonly findings?: readonly string[]
  } = {},
  links?: readonly EvidenceLinkViewModel[],
): FileRecordViewModel {
  return {
    id,
    title,
    status: 'new',
    assets: [],
    summary,
    ...(options.sourceLabel ? { sourceLabel: options.sourceLabel } : {}),
    ...(options.receivedLabel ? { receivedLabel: options.receivedLabel } : {}),
    ...(options.body ? { body: options.body } : {}),
    ...(options.diary ? { diary: options.diary } : {}),
    ...(options.metadata && options.metadata.length > 0 ? { metadata: options.metadata } : {}),
    ...(options.findings && options.findings.length > 0 ? { findings: options.findings } : {}),
    ...(links && links.length > 0 ? { links } : {}),
  }
}
