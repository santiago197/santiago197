'use client'

import { useState } from 'react'
import { evaluateConversation } from '@/lib/conversation-evaluator'

const SAMPLES = [
  {
    label: 'Precio sin respuesta',
    text: 'Cliente: Hola, ¿cuánto cuesta el manicure?\nBot: ¡Hola! ¿Qué día quieres venir?\nCliente: Primero quiero saber el precio\nBot: ¡Hola! ¿Qué día quieres venir?',
  },
  {
    label: 'Bot con error',
    text: 'Cliente: ¿Tienen cita el 23 de. octubre?\nBot: En este momento no puedo responder.\nCliente: ¿Hola?\nBot: En este momento no puedo responder.',
  },
  {
    label: 'Cita lograda',
    text: 'Cliente: ¿Cuánto vale el lavado de moto?\nBot: Cuesta $45.000 y tarda una hora. ¿Te sirve el sábado a las 10?\nCliente: Sí, a nombre de Ana\nBot: ¡Listo, Ana! Tu cita quedó confirmada.',
  },
]

export function ConversationDemo() {
  const [text, setText] = useState(SAMPLES[0].text)
  const result = evaluateConversation(text)
  const scoreColor = !result || result.score >= 8 ? '#16A34A' : result.score >= 5 ? '#D97706' : '#DC2626'

  return (
    <div
      id="demo"
      className="scroll-mt-24 bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-xl p-5 sm:p-8"
    >
      <h3 className="text-xl font-bold text-[var(--brand-text)] mb-2">Pruébalo: ¿por qué no agendó este cliente?</h3>
      <p className="text-sm text-[var(--brand-muted)] leading-relaxed mb-6 max-w-3xl">
        Elige un ejemplo o edita la conversación. El evaluador real de WallyBot usa un LLM como juez; esta
        versión usa reglas para correr en tu navegador, sin costo y sin enviar datos. Las conversaciones son
        inventadas.
      </p>

      <div className="grid lg:grid-cols-2 gap-6">
        <div>
          <div className="flex flex-wrap gap-2 mb-3">
            {SAMPLES.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setText(sample.text)}
                aria-pressed={text === sample.text}
                className="text-xs px-3 py-2 rounded-md border border-[var(--brand-border)] text-[var(--brand-text)] hover:border-[var(--brand-cyan)] aria-pressed:border-[var(--brand-cyan)] aria-pressed:text-[var(--brand-cyan)] transition-colors"
              >
                {sample.label}
              </button>
            ))}
          </div>
          <label htmlFor="demo-conversation" className="sr-only">
            Conversación a evaluar
          </label>
          <textarea
            id="demo-conversation"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={9}
            spellCheck={false}
            className="w-full rounded-lg border border-[var(--brand-border)] bg-[var(--brand-bg)] text-[var(--brand-text)] p-4 text-base sm:text-sm leading-relaxed focus:outline-none focus:border-[var(--brand-cyan)]"
          />
        </div>

        <div aria-live="polite">
          {result ? (
            <>
              <div className="flex items-center gap-4 mb-5">
                <span className="font-mono text-4xl font-bold" style={{ color: scoreColor }}>
                  {result.score}/10
                </span>
                <span className="text-base font-semibold text-[var(--brand-text)]">{result.outcome}</span>
              </div>
              {result.findings.length > 0 ? (
                <ul className="space-y-4">
                  {result.findings.map((finding) => (
                    <li key={finding.problem} className="text-sm leading-relaxed">
                      <p className="font-semibold text-[var(--brand-text)]">{finding.problem}</p>
                      <p className="text-[var(--brand-muted)]">Mejora: {finding.fix}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[var(--brand-muted)]">Las reglas no encontraron problemas.</p>
              )}
            </>
          ) : (
            <p className="text-sm text-[var(--brand-muted)]">
              Escribe al menos una línea que empiece con «Cliente:».
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
