# Santiago Rodríguez

**Full Stack Developer · Backend con TypeScript/Node.js y .NET · IA aplicada** — Bogotá, Colombia

Ingeniero de sistemas con más de 6 años construyendo software empresarial. Hoy trabajo en **Sumz** (Grupo Santo Domingo) llevando a producción un módulo de contratación con Node.js, TypeScript, Effect, React, PostgreSQL y GCP. Estudio la **Maestría en Inteligencia Artificial** (Universidad Sergio Arboleda) y desarrollo con agentes de IA siguiendo un proceso de especificación y revisión.

[Portafolio web](https://santiagorodriguez.vercel.app) · [LinkedIn](https://www.linkedin.com/in/santiago-rodriguezp/) · [Descargar CV](public/cv/Cv_Santiago_Rodriguez_2026.pdf)

## ⭐ Proyecto destacado

### [order-service](https://github.com/santiago197/Back-Eccomerce): webhook de pedidos → ERP, confiable e idempotente

Node.js 24 · Express 5 · SQLite (`node:sqlite`) · Zod · Pino · `node:test`

- Valida la firma **HMAC-SHA256 sobre el body crudo** (`timingSafeEqual`), con anti-replay opcional.
- **Idempotencia en dos capas** (`order_id` + `Idempotency-Key` hacia el ERP): los reenvíos de la tienda y los timeouts ambiguos no duplican pedidos.
- **Outbox persistente y worker** con lease, backoff exponencial con jitter y `Retry-After`; el estado del pedido es consultable (`PENDING → PROCESSING → SENT | RETRYING | FAILED`).
- Dinero en **enteros (BigInt)**: prorrateo de descuentos con el invariante `totalNet = bruto − descuento` probado con 2000 pedidos aleatorios.
- **88 pruebas** sin infraestructura externa, con un ERP simulado que falla el 30 % de las veces.
- Diseño documentado antes de codificar: [`docs/ODD.md`](https://github.com/santiago197/Back-Eccomerce/blob/main/docs/ODD.md) (decisiones, alternativas descartadas y contratos).

## 🤖 Cómo uso IA para construir software

- **Primero la especificación:** escribo el diseño (ODD/SDD) y las decisiones abiertas antes de pedir código.
- **Reviso cada entrega** contra el diseño y corro las pruebas antes de aceptarla.
- **Las decisiones de negocio son mías:** la IA propone y yo valido las reglas.
- En Sumz trabajo con varias sesiones de agentes en paralelo, con skills de frontend, backend, design system y testing.

## 🧰 Stack

| Área | Tecnologías |
|---|---|
| Backend | Node.js, TypeScript, Effect, .NET 8 / C#, ASP.NET Core, Entity Framework, SignalR |
| Frontend | React, Next.js, Tailwind CSS, MUI, TanStack Query |
| Datos | PostgreSQL, SQL Server, Supabase |
| Cloud y DevOps | GCP, Azure DevOps, CI/CD, Git |
| IA | Claude Code, LangGraph, Python, Claude API |

## 📂 Otros repositorios

| Repo | Qué demuestra |
|---|---|
| [CleanArchitecture](https://github.com/santiago197/CleanArchitecture) · [EventSourcing](https://github.com/santiago197/EventSourcing) | Arquitectura y patrones en C# |
| [Katas](https://github.com/santiago197/Katas) | Práctica de TDD en C# |
| [MAI](https://github.com/santiago197/MAI) | Trabajo de la Maestría en IA |

---

## Sobre este repositorio

Este repo contiene el código de mi [portafolio web](https://santiagorodriguez.vercel.app), construido con Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS y shadcn/ui, y desplegado en Vercel. Su README es también mi presentación en el perfil de GitHub.

El formulario de contacto abre WhatsApp con un mensaje prellenado, sin backend.

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # build de producción
pnpm lint    # linter
```
