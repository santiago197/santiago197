# Santiago Rodríguez

**Full Stack Developer · Backend con Python, Node.js y .NET · LLM y evaluación de modelos** — Bogotá, Colombia

Ingeniero de sistemas con más de 6 años construyendo software empresarial. Hoy trabajo en **Sumz** (Grupo Santo Domingo) donde tengo en producción un módulo de contratación (Node.js, TypeScript, Effect, React, PostgreSQL, GCP) y un servidor MCP en Python que genera precontratos desde Claude. Estudio la **Maestría en Inteligencia Artificial** (Universidad Sergio Arboleda) y desarrollo con agentes de IA siguiendo un proceso de especificación y revisión.

[Portafolio web](https://santiagorodriguez.vercel.app) · [LinkedIn](https://www.linkedin.com/in/santiago-rodriguezp/) · [Descargar CV](public/cv/Cv_Santiago_Rodriguez_2026.pdf)

## 📈 Impacto

| Problema | Qué creé | Resultado |
|---|---|---|
| Cada contrato tomaba cerca de una hora, entre revisar soportes y redactar (estimación del área jurídica) | Servidor MCP en Python que genera el precontrato desde Claude | Borrador en 0,8 s (mediana); 124 de 125 generaciones exitosas en preproducción |
| Un negocio cotizaba y agendaba a mano | WallyBot, asistente de WhatsApp con IA | De 20-30 a más de 60 citas al mes en su mejor etapa |
| Un módulo estimado en 6 meses | Desarrollo con agentes de IA en paralelo y revisión humana | En producción en 2 meses |
| Migrar más de 1.500 proveedores tardaba 60 minutos | Procesamiento paralelo en .NET | 20 minutos (−67 %) |

**[Prueba el demo: ¿por qué no agendó este cliente? →](https://santiagorodriguez.vercel.app/#demo)** Código en [`lib/conversation-evaluator.ts`](lib/conversation-evaluator.ts).

## ⭐ Proyecto destacado

### [WallyBot](https://wallybot.co): bots de WhatsApp para PYMES colombianas

SaaS multi-tenant en producción, con clientes activos. **[Ver el sitio →](https://wallybot.co)**

Node.js · Express · Next.js · Supabase · WhatsApp Cloud API · Claude, OpenAI y Gemini

- **Evaluador de conversaciones:** toma chats reales, los compara con el resultado (hubo cita o no), los puntúa con un LLM como juez según una rúbrica por tipo de caso y propone cambios al flujo.
- **Capa de LLM con failover** entre tres proveedores, timeouts, alerta por caída sostenida y prompt caching.
- **Webhooks verificados** con HMAC-SHA256 y 143 archivos de pruebas automatizadas.
- **Panel de administración** en Next.js, con agenda y analítica por negocio.

## 📄 Servidor MCP de precontratos (Sumz)

Python · MCP · GCP · Claude Code

- **13 herramientas** para leer documentos, validar la solicitud, generar el precontrato en Word y ajustarlo.
- **Generación determinística:** el documento sale de plantillas aprobadas y código, sin que el modelo invente cláusulas. Una persona lo revisa siempre.
- **Mods para Claude Code** que muestran el estado de cada contrato, el costo, los tokens y el tiempo de la sesión.

## 🎓 Proyectos de la Maestría en IA

- **Clasificación de segmentos de contratos** (Python, scikit-learn, Keras, Transformers): cuatro modelos, 3 semillas e intervalos de confianza por bootstrap. TF-IDF empató con un BERT en español (F1 0,815 y 0,817) en 4 segundos frente a casi 3 horas.
- **Pronóstico de PM2.5 en Bogotá** (Python, TensorFlow; en pareja): red recurrente validada con walk-forward, con error de 4,13 frente a 4,42 µg/m³ de la mejor línea base.
- **Tesis:** protocolo para medir calidad, costo y latencia de un sistema con LLM frente a una línea base. Ejecución prevista para 2027.

## 🤖 Cómo uso IA para construir software

- **Primero la especificación:** escribo el diseño (ODD/SDD) y las decisiones abiertas antes de pedir código.
- **Reviso cada entrega** contra el diseño y corro las pruebas antes de aceptarla.
- **Las decisiones de negocio son mías:** la IA propone y yo valido las reglas.
- En Sumz trabajo con varias sesiones de agentes en paralelo, con skills de frontend, backend, design system y testing.

## 🧰 Stack

| Área | Tecnologías |
|---|---|
| Python e IA | Python, MCP, LangGraph, APIs de Claude, OpenAI y Gemini, scikit-learn, TensorFlow / Keras, Transformers |
| Backend | Node.js, TypeScript, Effect, .NET 8 / C#, ASP.NET Core, Entity Framework, SignalR |
| Frontend | React, Next.js, Tailwind CSS, MUI, TanStack Query |
| Datos | PostgreSQL, SQL Server, Supabase |
| Cloud y DevOps | GCP, Azure DevOps, CI/CD, Git |
| Desarrollo con agentes | Claude Code |

## 📂 Otros repositorios

| Repo | Qué demuestra |
|---|---|
| [CleanArchitecture](https://github.com/santiago197/CleanArchitecture) · [EventSourcing](https://github.com/santiago197/EventSourcing) | Arquitectura y patrones en C# |
| [Katas](https://github.com/santiago197/Katas) | Práctica de TDD en C# |

---

## Sobre este repositorio

Este repo contiene el código de mi [portafolio web](https://santiagorodriguez.vercel.app), construido con Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS y shadcn/ui, y desplegado en Vercel. Su README es también mi presentación en el perfil de GitHub.

El formulario de contacto abre WhatsApp con un mensaje prellenado, sin backend.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # build de producción
pnpm lint    # linter
```
