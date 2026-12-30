/**
 * Presentation-only contracts for the detective desktop apps.
 *
 * Callers must populate these models from an already-sanitized projection.
 * Components never receive a case definition, private IR, source locator, or
 * engine command object; user intent leaves through the callbacks below.
 */

export type AssetKind = 'image' | 'audio' | 'video' | 'document' | 'file'

export interface AuthorizedAssetViewModel {
  readonly id: string
  readonly kind: AssetKind
  readonly label: string
  readonly mimeType?: string
  readonly description?: string
  /** A host-authorized, player-safe URL. Never pass an authored source locator. */
  readonly deliveryUrl?: string
  /** A host-authorized thumbnail URL, if different from deliveryUrl. */
  readonly thumbnailUrl?: string
  readonly durationLabel?: string
}

export interface EvidenceLinkViewModel {
  readonly id: string
  readonly label: string
}

export type CasebookContactActionStatus = 'ready' | 'pending' | 'completed'

/**
 * Player-facing follow-up attached to the currently selected case note.
 * `affordanceId` is opaque to the component and is only returned to its host.
 */
export interface CasebookContactActionViewModel {
  readonly affordanceId: string
  readonly label: string
  readonly description?: string
  readonly destinationLabel?: string
  readonly status?: CasebookContactActionStatus
  readonly statusLabel?: string
}

/**
 * A presentation-safe action offered by the runtime on a specific app
 * surface. The engine command deliberately stays outside component models;
 * apps return only this opaque id to their host.
 */
export interface AffordanceViewModel {
  readonly id: string
  readonly label: string
  readonly costLabel?: string
  readonly risk?: 'normal' | 'consequential' | 'terminal'
  /** Authored player-facing consequence or confirmation copy, never command data. */
  readonly consequence?: string
}

export interface InvestigationLeadViewModel extends AffordanceViewModel {
  readonly surface: 'phone' | 'web' | 'files' | 'casebook' | 'inbox'
}

export type DeductionStatus = 'ready' | 'supported' | 'waiting'

export interface CasebookEntryViewModel {
  readonly id: string
  readonly title: string
  readonly body: string
  readonly eyebrow?: string
  readonly timestampLabel?: string
  readonly evidence?: readonly EvidenceLinkViewModel[]
  readonly findings?: readonly string[]
}

export interface CasebookDeductionViewModel {
  readonly id: string
  readonly title: string
  readonly summary?: string
  readonly result?: string
  readonly status: DeductionStatus
  readonly supportLabel?: string
  readonly costLabel?: string
}

export interface CasebookViewModel {
  readonly heading?: string
  readonly synopsis?: string
  readonly phaseLabel?: string
  readonly entries: readonly CasebookEntryViewModel[]
  readonly deductions: readonly CasebookDeductionViewModel[]
  /** Active player-facing actions across every app, without their command payloads. */
  readonly leads: readonly InvestigationLeadViewModel[]
  /** Authored person lookups relevant to the selected note. */
  readonly contactActions?: readonly CasebookContactActionViewModel[]
  readonly selectedEntryId?: string
  /** Authored diary (DH-01). */
  readonly diary?: DiaryViewModel
  /** Authored organization reference (DH-01). */
  readonly organization?: OrganizationViewModel
  /** Authored case card document links plus direct archive callbacks. */
  readonly caseCard?: CaseCardViewModel
  readonly timeline?: readonly TimelineItemViewModel[]
  readonly notes?: readonly CaseNoteViewModel[]
  readonly theories?: readonly CaseTheoryViewModel[]
  /** Authored multi-level hints (DH-01). */
  readonly hints?: readonly CasebookHintStageViewModel[]
  readonly selectedSectionId?: string
}

export interface CasebookHintStageViewModel {
  readonly id: string
  readonly title: string
  /** Ordered hint levels: direction, materials/contradiction, logical hint. */
  readonly levels: readonly string[]
}

export interface OrganizationDivisionViewModel {
  readonly id: string
  readonly name: string
  readonly description: string
}

export interface OrganizationViewModel {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly divisions: readonly OrganizationDivisionViewModel[]
}

export interface CaseDispatchEvidenceItemViewModel {
  readonly id: string
  readonly label: string
  readonly sourceLabel?: string
  readonly statusLabel?: string
}

/**
 * Player-safe projection for the fictional judicial-file application.
 * It models a report handoff without exposing engine commands or private case data.
 */
export interface CaseDispatchViewModel {
  readonly heading?: string
  readonly lifecycle: 'draft' | 'pending' | 'closed'
  readonly caseNumberLabel?: string
  readonly officeLabel?: string
  readonly statusLabel?: string
  readonly routeLabel?: string
  readonly updatedLabel?: string
  readonly summaryTitle?: string
  readonly summary: string
  readonly evidence: {
    readonly total: number
    readonly observed: number
    readonly decisive: number
    readonly items?: readonly CaseDispatchEvidenceItemViewModel[]
  }
  readonly affordances: readonly AffordanceViewModel[]
  /** Authored dispatch orders (DH-01). */
  readonly orders?: readonly DispatchOrderViewModel[]
  /** Authored internal dispatch notices (DH-01). */
  readonly notices?: readonly DispatchNoticeViewModel[]
  /** Authored dispatch messages (DH-01). */
  readonly messages?: readonly InboxMessageViewModel[]
}

export interface InboxThreadViewModel {
  readonly id: string
  /** Optional room that owns this conversation in the workspace UI. */
  readonly channelId?: string
  readonly sender: string
  readonly subject: string
  readonly preview: string
  readonly timestampLabel: string
  readonly unread?: boolean
  readonly badgeLabel?: string
}

export interface InboxMessageCtaViewModel {
  /** Presentation-only action token; its meaning remains with the host. */
  readonly id: string
  readonly label: string
  readonly accessibleLabel?: string
}

export interface InboxMessageViewModel {
  readonly id: string
  /** Optional authored conversation this message belongs to (DH-01 static inbox). */
  readonly threadId?: string
  readonly author: string
  readonly roleLabel?: string
  readonly avatarLabel?: string
  readonly body: string
  readonly timestampLabel: string
  readonly direction: 'incoming' | 'outgoing' | 'system'
  /** Ordered, host-authorized files attached to this presentation-only message. */
  readonly attachments?: readonly AuthorizedAssetViewModel[]
  /** Reveals the visual copy word by word while keeping one complete accessible copy. */
  readonly streaming?: boolean
  readonly cta?: InboxMessageCtaViewModel
}

export interface InboxChannelViewModel {
  readonly id: string
  readonly label: string
  /** Existing thread opened by this room. No authored command data belongs here. */
  readonly threadId?: string
  readonly topic?: string
  readonly unreadCount?: number
  readonly private?: boolean
}

export type InboxQuickPromptStatus = 'ready' | 'pending'

/**
 * Player-safe suggested message for a specific Inbox channel. The component
 * receives only authored copy and returns the opaque affordance token.
 */
export interface InboxQuickPromptViewModel {
  readonly affordanceId: string
  readonly channelId: string
  readonly label: string
  readonly request: string
  readonly status?: InboxQuickPromptStatus
}

export interface InboxViewModel {
  readonly workspaceLabel?: string
  readonly channels?: readonly InboxChannelViewModel[]
  readonly selectedChannelId?: string
  readonly channelLead?: {
    readonly name: string
    readonly roleLabel: string
    readonly avatarLabel?: string
    readonly promptLabel?: string
  }
  readonly typingAuthor?: string
  readonly quickPrompts?: readonly InboxQuickPromptViewModel[]
  readonly threads: readonly InboxThreadViewModel[]
  readonly selectedThreadId?: string
  readonly messages: readonly InboxMessageViewModel[]
  readonly replyDraft: string
  readonly sending?: boolean
}

export interface PhoneContactViewModel {
  readonly id: string
  readonly name: string
  readonly roleLabel?: string
  readonly detail?: string
  readonly initials?: string
  readonly available?: boolean
  readonly phoneNumber?: string
  readonly operatorLabel?: string
  readonly sourceLabel?: string
  readonly newlyAdded?: boolean
  readonly actions?: readonly {
    readonly action: string
    readonly label: string
    readonly actorField?: 'actor' | 'target' | 'from'
    readonly affordanceId?: string
    readonly costLabel?: string
    readonly available: boolean
  }[]
}

export interface PhoneOpenContactRequest {
  readonly contactId: string
  /** Change this value to explicitly request opening the same contact again. */
  readonly nonce: string | number
}

export interface PhoneCallViewModel {
  readonly id: string
  readonly contactId: string
  readonly contactName: string
  readonly timestampLabel: string
  readonly detailLabel?: string
  readonly durationLabel?: string
  readonly direction: 'incoming' | 'outgoing' | 'missed'
}

/** Transient app-only presentation state for one outgoing phone interaction. */
export interface PhoneOutgoingCallViewModel {
  readonly sessionId: number
  readonly phase: 'dialing' | 'speaking' | 'ending' | 'result'
  readonly contactId: string
  readonly contactName: string
  readonly roleLabel?: string
  readonly actionLabel: string
  readonly result?: string
  readonly successful?: boolean
}

export interface PhoneViewModel {
  /** Current game time, already formatted for the phone status bar by the host. */
  readonly clockLabel: string
  readonly contacts: readonly PhoneContactViewModel[]
  readonly recentCalls: readonly PhoneCallViewModel[]
  readonly affordances?: readonly AffordanceViewModel[]
  readonly selectedContactId?: string
  readonly outgoingCall?: PhoneOutgoingCallViewModel
  readonly incomingCall?: {
    readonly phase: 'ringing' | 'connected' | 'missed'
    readonly contactId: string
    readonly contactName: string
    readonly roleLabel?: string
    readonly body?: string
    readonly timestampLabel?: string
  }
  readonly activeCall?: {
    readonly contactId: string
    readonly contactName: string
    readonly elapsedLabel: string
    readonly transcript?: readonly string[]
  }
}

export type FileStatus = 'new' | 'observed'

export interface FileRecordViewModel {
  readonly id: string
  readonly title: string
  readonly sourceLabel?: string
  readonly receivedLabel?: string
  readonly summary?: string
  readonly findings?: readonly string[]
  readonly status: FileStatus
  /** Every asset attached to the evidence record, in authored order. */
  readonly assets: readonly AuthorizedAssetViewModel[]
  readonly metadata?: readonly {
    readonly label: string
    readonly value: string
  }[]
  /** Full textual body for document records. */
  readonly body?: string
  /** Diary content attached to a record (for example the Edward Kross diary). */
  readonly diary?: DiaryViewModel
  /** Related evidence links for this record. */
  readonly links?: readonly EvidenceLinkViewModel[]
}

export interface FilesViewModel {
  readonly records: readonly FileRecordViewModel[]
  readonly affordances: readonly AffordanceViewModel[]
  readonly selectedRecordId?: string
  /** Static story records (DH-01) that supplement runtime evidence records. */
  readonly specialRecords?: readonly FileRecordViewModel[]
}

/** A currently listed person card on the detective's private case board. */
export interface CaseBoardPersonPinViewModel {
  readonly id: string
  readonly kind: 'person'
  readonly name: string
  readonly roleLabel?: string
  readonly initials?: string
}

/** A currently public evidence image on the detective's private case board. */
export interface CaseBoardEvidencePinViewModel {
  readonly id: string
  readonly kind: 'evidence'
  readonly title: string
  readonly sourceLabel?: string
  readonly statusLabel?: string
  readonly asset: AuthorizedAssetViewModel
}

export type CaseBoardPinViewModel =
  | CaseBoardPersonPinViewModel
  | CaseBoardEvidencePinViewModel

/**
 * Presentation-only board material. The shell derives it from the current
 * public Phone and Finder projections; it never receives a case definition.
 */
export interface BoardConnectionViewModel {
  readonly id: string
  readonly from: string
  readonly to: string
  readonly basis: string
  readonly links?: readonly EvidenceLinkViewModel[]
}

export interface CaseBoardViewModel {
  readonly heading?: string
  readonly pins: readonly CaseBoardPinViewModel[]
  /** Authored investigation timeline (DH-01). */
  readonly timeline?: readonly TimelineItemViewModel[]
  /** Authored case notes (DH-01). */
  readonly notes?: readonly CaseNoteViewModel[]
  /** Authored theories (DH-01). */
  readonly theories?: readonly CaseTheoryViewModel[]
  /** Authored, document-grounded connections between people and evidence. */
  readonly connections?: readonly BoardConnectionViewModel[]
}

export interface WebResultViewModel {
  readonly id: string
  readonly title: string
  readonly displayUrl: string
  readonly excerpt: string
  readonly sourceLabel?: string
  readonly saved?: boolean
}

export interface WebPageViewModel {
  readonly id: string
  readonly title: string
  readonly displayUrl: string
  readonly byline?: string
  readonly paragraphs: readonly string[]
  /** Links to other authored pages or archive records. */
  readonly links?: readonly EvidenceLinkViewModel[]
}

export interface WebResearchViewModel {
  readonly query: string
  readonly results: readonly WebResultViewModel[]
  readonly affordances: readonly AffordanceViewModel[]
  readonly activePage?: WebPageViewModel
  /** Authored web pages (DH-01), for example Edward Kross's personal page. */
  readonly pages?: readonly WebPageViewModel[]
  readonly searching?: boolean
}

export interface EvidenceRailItemViewModel {
  readonly id: string
  readonly label: string
  readonly sourceLabel?: string
  readonly observed: boolean
  readonly assetKind?: AssetKind
}

export interface QuestionViewModel {
  readonly id: string
  readonly text: string
  readonly status: 'open' | 'answered'
  readonly detail?: string
}

export interface EvidenceQuestionsViewModel {
  readonly evidence: readonly EvidenceRailItemViewModel[]
  readonly questions: readonly QuestionViewModel[]
  readonly selectedEvidenceId?: string
  readonly selectedQuestionId?: string
  /** Additional investigation entities (people, artifacts, documents, events). */
  readonly entities?: readonly EvidenceEntityViewModel[]
}

// ---------------------------------------------------------------------------
// Optional DH-01 story content view models.
//
// These models are authored as player-safe public content (see
// src/krp/dh01-content.ts) and merged into the existing view models by the
// manifest workspace overlay. They never contain organizer-only answers.
// ---------------------------------------------------------------------------

/** Allowed case lifecycle statuses for authored dispatch material. */
export type CaseLifecycleStatus =
  | 'not-started'
  | 'in-progress'
  | 'blocked'
  | 'pending-check'
  | 'approved'

export interface CaseCardViewModel {
  readonly id: string
  readonly number: string
  readonly title: string
  readonly summary: string
  readonly status: string
  readonly departments: readonly string[]
  readonly keyPersons: readonly string[]
  readonly evidence: readonly string[]
  readonly documents: readonly string[]
  /** Clickable links to documents that are present in the archive. */
  readonly documentLinks?: readonly EvidenceLinkViewModel[]
  readonly openQuestions: readonly string[]
}

export interface TimelineItemViewModel {
  readonly id: string
  readonly time: string
  readonly title: string
  readonly description?: string
  readonly links?: readonly EvidenceLinkViewModel[]
}

export interface CaseNoteViewModel {
  readonly id: string
  readonly title: string
  readonly body: string
  readonly timestampLabel?: string
  readonly links?: readonly EvidenceLinkViewModel[]
}

export type CaseTheoryStatus = 'open' | 'supported' | 'refuted'

export interface CaseTheoryViewModel {
  readonly id: string
  readonly title: string
  readonly summary?: string
  readonly status: CaseTheoryStatus
}

export interface DiaryDayViewModel {
  readonly day: string
  readonly date: string
  readonly text: string
  /** Note about a missing or unavailable source, for example for days 1-3. */
  readonly note?: string
}

export interface DiaryViewModel {
  readonly id: string
  readonly title: string
  readonly days: readonly DiaryDayViewModel[]
  readonly postscript?: string
  /** Explains the postscript and which author wrote it. */
  readonly postscriptNote?: string
}

export interface DispatchOrderViewModel {
  readonly id: string
  readonly title: string
  readonly assignee?: string
  readonly status: string
  readonly instruction?: string
  readonly details?: string
}

export interface DispatchNoticeViewModel {
  readonly id: string
  readonly title: string
  readonly body: string
  readonly department?: string
}

export interface EvidenceEntityViewModel {
  readonly id: string
  readonly label: string
  readonly description?: string
  readonly status?: string
  readonly links?: readonly EvidenceLinkViewModel[]
}
