'use client'

import { motion } from 'framer-motion'
import { AgentPanel } from '@/components/AgentPanel'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: 'easeOut', delay },
})

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-[var(--brand-bg)]"
    >
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--brand-cyan) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <motion.p
              {...fadeUp(0)}
              className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--brand-cyan)] mb-6 flex items-center gap-3"
            >
              <span className="inline-block w-6 h-px shrink-0 bg-[var(--brand-cyan)]" />
              Abierto a roles Backend, Frontend e IA Engineer · Bogotá
            </motion.p>

            <motion.h1
              {...fadeUp(0.1)}
              className="font-playfair italic text-[72px] lg:text-[96px] leading-[0.9] text-[var(--brand-text)] mb-6 tracking-tight"
            >
              Santiago
              <br />
              Rodríguez
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-lg text-[var(--brand-muted)] mb-10 leading-relaxed"
            >
              Full Stack Developer
              <br />
              <span className="text-[var(--brand-text)] font-medium">
                Servidores MCP · Modelos LLM · Orquestación de agentes
              </span>
              <br />
              <span className="text-base">Python · TypeScript · Node.js · .NET 8</span>
              <br />
              <span className="text-sm">
                Estudiante de la Maestría en Inteligencia Artificial · Universidad Sergio Arboleda
              </span>
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('impacto')}
                className="px-8 py-3 rounded-md bg-[var(--brand-cyan)] text-white dark:text-[#0A0A0F] font-semibold text-sm hover:opacity-90 transition-opacity"
                aria-label="Ver resultados"
              >
                → Ver resultados
              </button>
              <a
                href="/cv/Cv_Santiago_Rodriguez_2026.pdf"
                download
                className="px-8 py-3 rounded-md border border-[var(--brand-text)]/20 text-[var(--brand-text)] font-medium text-sm hover:bg-[var(--brand-text)]/5 transition-colors text-center"
                aria-label="Descargar CV en PDF"
              >
                ↓ Descargar CV
              </a>
            </motion.div>
          </div>

          {/* Right: AI work panel */}
          <AgentPanel />
        </div>
      </div>
    </section>
  )
}
