'use client'

import { motion } from 'framer-motion'

const MCP_STEPS = [
  { tool: 'extract_documents', note: 'lee los soportes' },
  { tool: 'check_request', note: 'valida la solicitud' },
  { tool: 'generate_from_record', note: 'arma el Word · 0,8 s' },
  { tool: 'adjust_precontract', note: 'aplica los ajustes' },
]

const AGENTS = ['frontend', 'backend', 'design system', 'testing']
const METRICS = ['calidad', 'costo', 'latencia']

const reveal = (order: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: 0.5 + order * 0.12 },
})

function Heading({ color, title, detail }: { color: string; title: string; detail: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 mb-2.5">
      <h2 className="text-[13px] sm:text-sm font-bold" style={{ color }}>
        {title}
      </h2>
      <span className="text-[11px] text-[#8B949E] text-right">{detail}</span>
    </div>
  )
}

export function AgentPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-[#0D1117] border border-[#00E5FF]/20 rounded-xl p-5 sm:p-6 shadow-[0_24px_64px_rgba(0,0,0,0.45)] font-mono text-[#E8EDF2]"
    >
      <motion.div {...reveal(0)}>
        <Heading color="#00E5FF" title="Servidor MCP" detail="Python · en producción" />
        <ol className="space-y-1.5 border-l border-[#00E5FF]/30 pl-4">
          {MCP_STEPS.map(({ tool, note }, i) => (
            <motion.li
              key={tool}
              {...reveal(i + 1)}
              className="flex flex-wrap items-baseline justify-between gap-x-3 text-xs sm:text-[13px]"
            >
              <span>{tool}</span>
              <span className="text-[11px] sm:text-xs text-[#8B949E]">{note}</span>
            </motion.li>
          ))}
          <motion.li {...reveal(5)} className="text-xs sm:text-[13px] text-[#3FB950]">
            ✓ revisión humana
          </motion.li>
        </ol>
      </motion.div>

      <motion.div {...reveal(6)} className="mt-5 pt-5 border-t border-white/10">
        <Heading color="#A78BFA" title="Orquestación de agentes" detail="en paralelo" />
        <ul className="grid grid-cols-2 gap-2">
          {AGENTS.map((agent) => (
            <li
              key={agent}
              className="rounded-md border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1.5 text-xs"
            >
              {agent}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div {...reveal(7)} className="mt-5 pt-5 border-t border-white/10">
        <Heading color="#FBBF24" title="Evaluación de LLM" detail="un LLM como juez" />
        <ul className="grid grid-cols-3 gap-2">
          {METRICS.map((metric) => (
            <li
              key={metric}
              className="rounded-md border border-[#FBBF24]/30 bg-[#FBBF24]/10 px-2 py-1.5 text-center text-xs"
            >
              {metric}
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}
