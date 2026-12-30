import fs from 'node:fs'
import YAML from 'yaml'

const caseDoc = YAML.parse(fs.readFileSync('cases/dh-01/case.yml', 'utf8'))
const testsDir = 'cases/dh-01/tests'
const HF = 'Вывод обоснован и полон'
const HB = 'Вывод в целом обоснован, есть пробелы'

function deepMerge(a, b) {
  if (b === undefined) return a
  if (a === undefined) return b
  if (a && b && typeof a === 'object' && !Array.isArray(a) && typeof b === 'object' && !Array.isArray(b)) {
    const out = { ...a }
    for (const [k, v] of Object.entries(b)) out[k] = deepMerge(out[k], v)
    return out
  }
  return b
}

function observationValues(evidenceId) {
  const e = caseDoc.evidence[evidenceId]
  const out = {}
  for (const [key, value] of Object.entries(e.reports || {})) {
    if (typeof value === 'string' && value.includes('\n')) continue
    out[`${evidenceId}.${key}`] = value
  }
  return out
}

function buildStep(step, patch) {
  const out = {}
  let autoState = {}
  let expect = { result: { status: 'accepted' } }
  if (step.op === 'observe') {
    out['detective.observe'] = step.id
    autoState = {
      evidence: { [step.id]: 'observed' },
      observations: observationValues(step.id),
    }
  } else if (step.op === 'act') {
    out['detective.act'] = step.action
  } else if (step.op === 'deduce') {
    out['detective.deduce'] = step.id
    autoState = { deductions: { [step.id]: 'supported' } }
  } else if (step.op === 'conclude') {
    out['detective.conclude'] = step.target
    autoState = {
      final_conclusion: step.target,
      status: 'active',
      outcome: null,
      assessment: null,
    }
  } else {
    throw new Error(`unknown op ${step.op}`)
  }
  const state = deepMerge(autoState, patch ?? {})
  if (Object.keys(state).length > 0) expect.state = state
  out.expect = expect
  return out
}

const allDeductions = Object.keys(caseDoc.deductions)
const allSupported = Object.fromEntries(allDeductions.map((d) => [d, 'supported']))

const fullFinal = {
  status: 'ended',
  final_conclusion: null,
  outcome: 'solved',
  assessment: { score: 100, max_score: 100, band_label: HF },
  deductions: allSupported,
  evidence: {
    edward_diary: 'observed',
    e7_archive_request: 'observed',
    access_log: 'observed',
    thomas_profile: 'observed',
    e7_observation: 'observed',
    death_scene_protocol: 'observed',
    oscar_radio_log: 'observed',
    lucius_draft_letter: 'observed',
    rubezh_memo: 'observed',
    bw1_card: 'observed',
    m12_transport: 'observed',
    b17_seal_log: 'observed',
    service_gate_log: 'observed',
  },
  observations: {
    'bw1_card.status': 'stolen',
    'm12_transport.return_confirmed': false,
    'm12_transport.moved_to': 'b17',
    'b17_seal_log.found_state': 'm12-open-empty',
    'service_gate_log.camera_gap': '20:15-21:05',
    'oscar_radio_log.final_entry': '23:47-enters-b17',
    'death_scene_protocol.killer_established': false,
    'lucius_draft_letter.motive': 'restore-standing-and-power',
    'rubezh_memo.preparation': 'b17-transfer-proposal',
  },
}

const initialExpect = {
  state: {
    status: 'active',
    evidence: {
      edward_diary: 'available',
      e7_archive_request: 'hidden',
      access_log: 'hidden',
      death_scene_protocol: 'hidden',
    },
    affordances: {
      request_e7_archive: 'offered',
      request_access_log: 'offered',
      search_e7_observation: 'offered',
      conclude_lucius: 'hidden',
      conclude_thomas: 'hidden',
      conclude_edward: 'hidden',
      conclude_vera: 'hidden',
      conclude_mira: 'hidden',
      conclude_orlov: 'hidden',
      conclude_nina: 'hidden',
    },
    deductions: {
      e7_false_alibi: 'unknown',
      thomas_pass_m017: 'unknown',
      edward_died: 'unknown',
      oscar_died: 'unknown',
      bw1_stolen: 'unknown',
      location_b17: 'unknown',
      lucius_backstory: 'unknown',
      lucius_motive: 'unknown',
      deaths_unresolved: 'unknown',
    },
    final_conclusion: null,
    outcome: null,
    assessment: null,
  },
}

const configs = [
  {
    file: 'full_solution',
    seq: '.tmp_seq_full.json',
    description:
      'Complete real playthrough without any accusation: collect archive, guard, transport, service, Azkaban, death and Lucius materials, reach all 13 supported deductions, and verify the case ends with outcome solved, score 100, while theft and deaths remain unresolved.',
    initial: initialExpect,
    patches: {},
    final: { state: fullFinal },
  },
  {
    file: 'non_linear_order',
    seq: '.tmp_seq_nonlin.json',
    description:
      'Non-linear playthrough: start with the access-log and Thomas branches, request both archive and shift materials together, investigate deaths before the wand chain, and still reach the same final solved state with score 100.',
    initial: initialExpect,
    patches: {
      5: { affordances: { conclude_thomas: 'offered', conclude_lucius: 'hidden', conclude_edward: 'hidden', conclude_vera: 'hidden', conclude_mira: 'hidden', conclude_orlov: 'hidden', conclude_nina: 'hidden' } },
      12: { final_conclusion: null, status: 'active', outcome: null },
      31: {
        deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'supported' },
        affordances: { conclude_edward: 'offered', conclude_orlov: 'hidden' },
        status: 'active',
      },
      44: {
        deductions: { bw1_stolen: 'supported', location_b17: 'supported', bw1_left_krp: 'supported' },
        affordances: { conclude_lucius: 'hidden' },
        final_conclusion: null,
      },
    },
    final: { state: fullFinal },
  },
  {
    file: 'revision_after_wrong',
    seq: '.tmp_seq_revision.json',
    description:
      'Wrong conclusion correction: submit Thomas on the M-017 ground, clear Thomas, complete the Lucius chain and replace the final conclusion with Lucius before finishing the deaths chain; the case ends solved with the corrected conclusion recorded and the false-accusation penalty reflected in the score.',
    initial: initialExpect,
    patches: {
      16: { affordances: { conclude_thomas: 'offered', conclude_lucius: 'hidden' } },
      17: { evidence: { access_log: 'observed', thomas_profile: 'observed' }, deductions: { thomas_pass_m017: 'supported' }, status: 'active', outcome: null, assessment: null },
      22: { final_conclusion: 'thomas', status: 'active', outcome: null, assessment: null },
      46: {
        deductions: { lucius_motive: 'supported', deaths_unresolved: 'unknown' },
        affordances: { conclude_lucius: 'offered', conclude_thomas: 'offered', conclude_edward: 'hidden', conclude_orlov: 'hidden' },
        final_conclusion: 'thomas',
        status: 'active',
        outcome: null,
      },
      47: { final_conclusion: 'lucius', status: 'active', outcome: null, assessment: null },
    },
    final: {
      state: {
        status: 'ended',
        final_conclusion: 'lucius',
        outcome: 'solved',
        assessment: { score: 75, max_score: 100, band_label: HB },
        deductions: allSupported,
        evidence: { edward_killed_protocol: 'observed', oscar_killed_protocol: 'observed', death_scene_protocol: 'observed' },
        observations: {
          'death_scene_protocol.killer_established': false,
          'lucius_draft_letter.motive': 'restore-standing-and-power',
          'm12_transport.return_confirmed': false,
        },
      },
    },
  },
  {
    file: 'wrong_conclusion_thomas',
    seq: '.tmp_seq_wrongThomas.json',
    description:
      'Submit the Thomas version on the M-017 pass deduction, then establish his alibi and the lost-pass report; the wrong final conclusion stays recorded and the case remains active with no outcome.',
    initial: initialExpect,
    patches: {
      17: { evidence: { access_log: 'observed', thomas_profile: 'observed' }, deductions: { thomas_pass_m017: 'supported' }, status: 'active', outcome: null, assessment: null },
      22: { deductions: { thomas_pass_m017: 'supported', thomas_cleared: 'supported' }, final_conclusion: 'thomas', status: 'active', outcome: null, assessment: null },
    },
  },
  {
    file: 'wrong_conclusions_orlov_nina',
    seq: '.tmp_seq_wrongON.json',
    description:
      'Submit the Orlov version only after his admission about leaving the post, then obtain the service-gate log, ask Nina about the corridor and submit the Nina version; both submissions keep the case open and the final conclusion is replaced.',
    initial: initialExpect,
    patches: {
      6: { affordances: { request_oscar_radio: 'offered', deduce_oscar_died: 'offered', conclude_orlov: 'hidden', conclude_nina: 'hidden', conclude_edward: 'hidden', conclude_vera: 'hidden' } },
      8: { deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'unknown' }, affordances: { conclude_edward: 'offered', conclude_orlov: 'hidden', deduce_deaths_unresolved: 'hidden' } },
      12: { affordances: { deduce_deaths_unresolved: 'offered', conclude_edward: 'offered', conclude_orlov: 'hidden', conclude_nina: 'hidden' } },
      13: { affordances: { conclude_orlov: 'offered', conclude_lucius: 'hidden', conclude_thomas: 'hidden', conclude_edward: 'offered', conclude_vera: 'hidden', conclude_mira: 'hidden', conclude_nina: 'hidden' }, final_conclusion: null, status: 'active', outcome: null },
      14: { status: 'active', outcome: null, assessment: null },
      22: { affordances: { ask_nina_corridor: 'offered', conclude_nina: 'hidden', conclude_orlov: 'offered', conclude_edward: 'offered' } },
      23: { affordances: { conclude_nina: 'offered', conclude_orlov: 'offered' }, final_conclusion: 'orlov', status: 'active', outcome: null },
      24: { deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'unknown' }, final_conclusion: 'nina', status: 'active', outcome: null, assessment: null },
    },
  },
  {
    file: 'deaths_investigation',
    seq: '.tmp_seq_deaths.json',
    description:
      'Deaths investigation: establish both death protocols, the radio log and the scene protocol, deduce that the killer and link to the theft are unestablished, submit the Edward and Orlov versions only after their grounds, and verify the case remains open.',
    initial: initialExpect,
    patches: {
      5: { affordances: { deduce_edward_died: 'offered', deduce_oscar_died: 'hidden', conclude_edward: 'hidden' } },
      6: { affordances: { request_oscar_radio: 'offered', deduce_oscar_died: 'offered', conclude_edward: 'hidden', conclude_orlov: 'hidden' } },
      7: { deductions: { edward_died: 'supported', oscar_died: 'unknown', deaths_unresolved: 'unknown' }, affordances: { conclude_edward: 'offered', conclude_orlov: 'hidden', deduce_deaths_unresolved: 'hidden' } },
      8: { deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'unknown' }, affordances: { conclude_edward: 'offered', conclude_orlov: 'hidden', deduce_deaths_unresolved: 'hidden' } },
      10: { affordances: { request_death_scene: 'offered', ask_orlov_absence: 'offered', ask_orlov_death_scene: 'offered', conclude_orlov: 'hidden' }, final_conclusion: null, status: 'active' },
      12: { affordances: { deduce_deaths_unresolved: 'offered', conclude_edward: 'offered', conclude_orlov: 'hidden' } },
      13: { deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'supported' }, affordances: { conclude_edward: 'offered', conclude_orlov: 'hidden' }, final_conclusion: null, status: 'active', outcome: null },
      14: { affordances: { conclude_orlov: 'hidden' }, status: 'active', outcome: null, assessment: null },
      15: { affordances: { conclude_orlov: 'offered' }, final_conclusion: 'edward', status: 'active', outcome: null },
      16: { deductions: { edward_died: 'supported', oscar_died: 'supported', deaths_unresolved: 'supported' }, final_conclusion: 'orlov', status: 'active', outcome: null, assessment: null },
    },
  },
]

for (const cfg of configs) {
  const seq = JSON.parse(fs.readFileSync(cfg.seq, 'utf8'))
  const steps = []
  if (cfg.initial) steps.push({ expect: cfg.initial })
  seq.forEach((step, index) => {
    steps.push(buildStep(step, cfg.patches[index + 1]))
  })
  if (cfg.final) steps.push({ expect: cfg.final })
  const doc = {
    schema: 'case-test/v0.1',
    case: { id: 'official.dh-01', version: '0.1.0' },
    scenario: {
      id: cfg.file,
      perspective: 'detective',
      description: cfg.description,
      steps,
    },
  }
  fs.writeFileSync(`${testsDir}/${cfg.file}.yml`, YAML.stringify(doc, { lineWidth: 0 }))
  console.log('wrote', cfg.file, steps.length, 'steps')
}

// minimal real scenario
const minimalDoc = {
  schema: 'case-test/v0.1',
  case: { id: 'official.dh-01', version: '0.1.0' },
  scenario: {
    id: 'minimal',
    perspective: 'detective',
    description:
      'Minimal real scenario: the case starts active with only the diary available and three core affordances offered; observing the diary reveals its content and nothing else.',
    steps: [
      {
        expect: {
          state: {
            status: 'active',
            evidence: { edward_diary: 'available', e7_archive_request: 'hidden' },
            affordances: {
              request_e7_archive: 'offered',
              request_access_log: 'offered',
              search_e7_observation: 'offered',
              conclude_lucius: 'hidden',
              conclude_thomas: 'hidden',
              conclude_edward: 'hidden',
              conclude_vera: 'hidden',
              conclude_mira: 'hidden',
              conclude_orlov: 'hidden',
              conclude_nina: 'hidden',
            },
            outcome: null,
          },
        },
      },
      {
        'detective.observe': 'edward_diary',
        expect: {
          result: { status: 'accepted' },
          state: {
            evidence: { edward_diary: 'observed' },
            observations: {
              'edward_diary.owner': 'edward',
              'edward_diary.postscript': 'ВЫ МЕНЯ НЕ НАЙДЁТЕ.',
            },
          },
        },
      },
    ],
  },
}
fs.writeFileSync(`${testsDir}/minimal.yml`, YAML.stringify(minimalDoc, { lineWidth: 0 }))
console.log('wrote minimal')
