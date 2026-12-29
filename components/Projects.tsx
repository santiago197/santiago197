'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'

interface Project {
  slug: string
  title: string
  type: string
  description: string
  url?: string
  stack: string[]
  accent: string
}

const PROJECTS: Project[] = [
  {
    slug: 'bot-whatsapp',
    title: 'WallyBot',
    type: 'SaaS · Bots de WhatsApp',
    description:
      'Plataforma multi-tenant para PYMES colombianas, con clientes activos. Agenda citas por WhatsApp, conecta tres proveedores de LLM con failover automático e incluye un evaluador que puntúa conversaciones reales con un LLM como juez y sugiere mejoras al flujo.',
    url: 'https://wallybot.co',
    stack: ['Node.js', 'Express', 'Next.js', 'Supabase', 'WhatsApp Cloud API', 'Claude API'],
    accent: '#16A34A',
  },
  {
    slug: 'mcp-precontratos',
    title: 'Servidor MCP de precontratos',
    type: 'Sumz · IA aplicada',
    description:
      'Servidor MCP en Python que genera precontratos en Word desde Claude: lee documentos, valida la solicitud y arma el contrato con plantillas aprobadas (mediana de 0,8 segundos en preproducción). Incluye mods para Claude Code que muestran el estado de cada contrato, el costo, los tokens y el tiempo.',
    stack: ['Python', 'MCP', 'GCP', 'Claude Code'],
    accent: '#EA580C',
  },
  {
    slug: 'evaluacion-modelos',
    title: 'Clasificación de segmentos de contratos',
    type: 'Maestría en IA · NLP',
    description:
      'Comparación de cuatro modelos con 3 semillas e intervalos de confianza por bootstrap. TF-IDF empató con un BERT en español (F1 0,815 y 0,817) con 4 segundos de cómputo frente a casi 3 horas; BERT solo justifica su costo en las clases más difíciles.',
    stack: ['Python', 'scikit-learn', 'Keras', 'Transformers'],
    accent: '#7C3AED',
  },
  {
    slug: 'pronostico-pm25',
    title: 'Pronóstico de PM2.5 en Bogotá',
    type: 'Maestría en IA · Series de tiempo',
    description:
      'Proyecto académico en pareja. Red recurrente GRU que pronostica la calidad del aire a 4 días en cuatro estaciones, validada con walk-forward. Es la única variante que superó de forma concluyente a la mejor línea base (error de 4,13 frente a 4,42 µg/m³).',
    stack: ['Python', 'TensorFlow', 'Keras', 'pandas'],
    accent: '#0891B2',
  },
  {
    slug: 'seleccionadm',
    title: 'Sistema Selección Admins PH',
    type: 'Aplicación web · SaaS',
    description:
      'Plataforma que digitaliza la selección de administradores para conjuntos residenciales colombianos según Ley 675 de 2001. Evaluación ponderada automática, votación individual por consejero, resultados en tiempo real con semáforo visual, exportación PDF y Excel.',
    url: 'https://phsuite.vercel.app/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    accent: '#2563EB',
  },
  {
    slug: 'buhos-co',
    title: 'Búhos Nocturnos .co',
    type: 'E-commerce · Geolocalización',
    description:
      'Sitio corporativo de licorería nocturna con cobertura en Bogotá y Soacha. Selector de zona por mapa interactivo, catálogo de productos, integración directa con WhatsApp Business, SEO optimizado para búsquedas locales y Google Tag Manager.',
    url: 'https://buhosnocturnos.co/',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'GTM', 'WhatsApp API'],
    accent: '#7C3AED',
  },
  {
    slug: 'buhos-com',
    title: 'Búhos Nocturnos .com',
    type: 'Plataforma web full stack',
    description:
      'Plataforma web con información corporativa, catálogo de productos y blog para licorería nocturna con cobertura en Bogotá y Soacha. Desarrollada con HTML, JavaScript y CSS. SEO optimizado, integración con Google Analytics.',
    url: 'https://buhosnocturnos.com/',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    accent: '#7C3AED',
  },
  {
    slug: 'iedbagazal',
    title: 'IED Bagazal',
    type: 'Portal educativo · Pro-bono',
    description:
      'Portal educativo para institución pública de Villeta, Cundinamarca. Sistema de gestión de contenidos, comunicación con la comunidad educativa y publicación de información institucional. Proyecto de impacto social.',
    url: 'https://iedbagazal.edu.co/',
    stack: ['NextJS', 'TypeScript', 'Tailwind CSS', 'Google Analytics', 'Supabase'],
    accent: '#059669',
  },
  {
    slug: 'enfercare',
    title: 'Enfercare IPS',
    type: 'Sitio web · Salud',
    description:
      'Sitio web de una IPS en WordPress y Elementor: auditoría de UX/UI móvil, correcciones de diseño y tipografía, y documentación de entrega.',
    url: 'https://enfercare.com.co/',
    stack: ['WordPress', 'Elementor', 'PHP', 'MySQL'],
    accent: '#DC2626',
  },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group flex flex-col bg-[var(--brand-surface)] border border-[var(--brand-border)] rounded-xl overflow-hidden hover:border-[var(--brand-cyan)]/40 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-all duration-300"
    >
      {/* Browser frame + screenshot */}
      <div className="relative aspect-video bg-[#0D1117] overflow-hidden">
        {/* Browser chrome */}
        <div className="absolute top-0 left-0 right-0 z-10 h-7 bg-[#1a1a2e] border-b border-white/5 flex items-center px-3 gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" aria-hidden="true" />
          <div className="ml-2 flex-1 h-4 bg-white/5 rounded-full" aria-hidden="true" />
        </div>

        {/* Screenshot */}
        <Image
          src={`/screenshots/${project.slug}.png`}
          alt={`Preview de ${project.title}`}
          fill
          className="object-cover object-top mt-7"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* Hover overlay */}
        {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
            <span className="font-mono text-xs text-white tracking-widest uppercase">
              Ver proyecto ↗
            </span>
          </div>
        </a>
        )}
        {/* Type badge */}
        <div
          className="absolute top-9 left-3 z-10 font-mono text-[9px] px-2 py-0.5 rounded tracking-wider uppercase text-white"
          style={{ backgroundColor: project.accent }}
          aria-label={`Tipo: ${project.type}`}
        >
          {project.type}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3 className="font-semibold text-[var(--brand-text)] text-base leading-tight">
          {project.title}
        </h3>
        <p className="text-sm text-[var(--brand-muted)] leading-relaxed flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5" role="list" aria-label="Stack tecnológico">
          {project.stack.map((tech) => (
            <span
              key={tech}
              role="listitem"
              className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/5 text-[var(--brand-muted)] border border-white/8"
            >
              {tech}
            </span>
          ))}
        </div>
        {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--brand-cyan)] hover:underline mt-1"
          aria-label={`Ver proyecto ${project.title} en nueva pestaña`}
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Ver proyecto
        </a>
        )}
      </div>
    </motion.article>
  )
}

export function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-[var(--brand-bg)]">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs text-[var(--brand-cyan)] tracking-widest uppercase mb-3"
        >
          // 05
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-playfair italic text-4xl lg:text-5xl text-[var(--brand-text)] mb-16"
        >
          Proyectos
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
