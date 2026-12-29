// Versión con reglas del evaluador de conversaciones: corre en el navegador, sin enviar datos.

export type Speaker = 'cliente' | 'bot'
export interface Turn {
  speaker: Speaker
  text: string
}
export interface Finding {
  problem: string
  fix: string
  penalty: number
}
export interface Evaluation {
  outcome: string
  booked: boolean
  score: number
  findings: Finding[]
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9$ ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export function parseConversation(raw: string): Turn[] {
  return raw.split('\n').flatMap((line) => {
    const match = line.match(/^\s*(cliente|bot)\s*:\s*(.+)$/i)
    if (!match) return []
    return [{ speaker: match[1].toLowerCase() as Speaker, text: match[2].trim() }]
  })
}

function classifyOutcome(turns: Turn[], booked: boolean): string {
  if (booked) return 'Cita agendada'
  const customerMessages = turns.filter((turn) => turn.speaker === 'cliente').length
  if (customerMessages <= 1) return 'Abandono en el primer mensaje'
  if (customerMessages <= 3) return 'Abandono temprano'
  return 'Abandono con el flujo avanzado'
}

function findProblems(turns: Turn[]): Finding[] {
  const botTexts = turns.filter((turn) => turn.speaker === 'bot').map((turn) => normalize(turn.text))
  const findings: Finding[] = []

  if (botTexts.some((text) => /no puedo responder|no logre entender|no entendi/.test(text))) {
    findings.push({
      problem: 'El bot respondió con un error y dejó al cliente sin salida.',
      fix: 'Ofrecer botones para seguir agendando o hablar con una persona, y avisar al negocio.',
      penalty: 4,
    })
  }
  if (new Set(botTexts).size < botTexts.length) {
    findings.push({
      problem: 'El bot repitió el mismo mensaje.',
      fix: 'Detectar la repetición y cambiar de estrategia en el segundo intento.',
      penalty: 2,
    })
  }
  const unansweredPrice = turns.some((turn, i) => {
    const reply = turns[i + 1]
    const asksPrice = turn.speaker === 'cliente' && /cuanto|precio|valor|cuesta/.test(normalize(turn.text))
    return asksPrice && !(reply?.speaker === 'bot' && /\$\s*\d|\d{2,}/.test(reply.text))
  })
  if (unansweredPrice) {
    findings.push({
      problem: 'El cliente preguntó el precio y no lo recibió.',
      fix: 'Responder el valor primero y luego ofrecer los horarios.',
      penalty: 3,
    })
  }
  return findings
}

export function evaluateConversation(raw: string): Evaluation | null {
  const turns = parseConversation(raw)
  if (!turns.some((turn) => turn.speaker === 'cliente')) return null

  const booked = turns.some(
    (turn) => turn.speaker === 'bot' && /cita (quedo )?(confirmada|agendada)/.test(normalize(turn.text)),
  )
  const findings = findProblems(turns)
  const penalty = findings.reduce((total, finding) => total + finding.penalty, booked ? 0 : 1)
  return {
    outcome: classifyOutcome(turns, booked),
    booked,
    score: Math.max(1, 10 - penalty),
    findings,
  }
}
