import { ConversationDemo } from '@/components/ConversationDemo'

interface ImpactCase {
  metric: string
  metricLabel: string
  title: string
  problem: string
  solution: string
  result: string
}

const CASES: ImpactCase[] = [
  {
    metric: '0,8 s',
    metricLabel: 'por borrador (mediana en preproducción)',
    title: 'Automaticé la redacción de precontratos',
    problem: 'Un área jurídica dedicaba cerca de una hora a cada contrato, entre revisar soportes y redactar (estimación del área).',
    solution: 'Un servidor MCP en Python que lee los soportes, valida la solicitud y genera el Word desde Claude.',
    result:
      '125 generaciones en 14 días de preproducción, 124 exitosas. Una persona revisa siempre el borrador.',
  },
  {
    metric: '20-30 → 60+',
    metricLabel: 'citas al mes en su mejor etapa',
    title: 'Creé un asistente que agenda por WhatsApp',
    problem: 'Un negocio de detailing cotizaba y agendaba a mano, por teléfono.',
    solution: 'WallyBot: responde, cotiza y agenda a cualquier hora, con IA para lo que se sale del guion.',
    result: 'El dueño dejó de levantar el teléfono para agendar. Hoy es un SaaS con varios negocios activos.',
  },
  {
    metric: '6 → 2 meses',
    metricLabel: 'de desarrollo',
    title: 'Integré agentes de IA al desarrollo de software',
    problem: 'Un módulo de contratación tenía una estimación inicial de 6 meses.',
    solution: 'Especificaciones primero y agentes en paralelo para frontend, backend y pruebas, con revisión mía.',
    result: 'El módulo salió en un tercio del tiempo y hoy está en producción.',
  },
  {
    metric: '−67 %',
    metricLabel: 'de tiempo de proceso',
    title: 'Aceleré la migración de proveedores',
    problem: 'Cargar más de 1.500 proveedores en el ERP tardaba 60 minutos.',
    solution: 'Procesamiento paralelo en .NET con progreso en tiempo real. Aquí no hacía falta IA.',
    result: 'La misma carga termina en 20 minutos.',
  },
]

const STEPS = [
  ['Problema', 'problem'],
  ['Solución', 'solution'],
  ['Resultado', 'result'],
] as const

export function Impact() {
  return (
    <section id="impacto" className="py-24 bg-[var(--brand-bg)]">
      <div className="container mx-auto px-4 max-w-6xl">
        <p className="font-mono text-xs text-[var(--brand-cyan)] tracking-widest uppercase mb-3">{'// 03'}</p>
        <h2 className="font-playfair italic text-4xl lg:text-5xl text-[var(--brand-text)] mb-12">Impacto</h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {CASES.map((item) => (
            <article
              key={item.title}
              className="bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-xl p-6 sm:p-8"
            >
              <p className="font-mono text-3xl sm:text-4xl font-bold text-[var(--brand-cyan)]">{item.metric}</p>
              <p className="text-sm text-[var(--brand-muted)] mb-5">{item.metricLabel}</p>
              <h3 className="text-lg font-bold text-[var(--brand-text)] mb-4">{item.title}</h3>
              <dl className="space-y-3 text-sm leading-relaxed">
                {STEPS.map(([label, key]) => (
                  <div key={key}>
                    <dt className="font-semibold text-[var(--brand-text)]">{label}</dt>
                    <dd className="text-[var(--brand-muted)]">{item[key]}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <ConversationDemo />
      </div>
    </section>
  )
}
