# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev       # Start development server
pnpm build     # Production build
pnpm start     # Run production server
pnpm lint      # Run Next.js ESLint
```

No test suite is configured.

## Architecture

Single-page portfolio built with **Next.js 16 App Router**, **TypeScript**, and **Tailwind CSS**. All content lives on a single route (`app/page.tsx`) that composes the section components stacked vertically. Navigation uses smooth scroll via `document.getElementById().scrollIntoView()` — there is no multi-page routing.

### Key architectural decisions

- **No backend.** The contact form constructs a WhatsApp Web URL with the encoded message and opens it in the browser — no API routes, no email service.
- **Build errors suppressed.** `next.config.mjs` sets `eslint.ignoreDuringBuilds: true` and `typescript.ignoreBuildErrors: true`. TypeScript and lint errors will not fail builds.
- **CSS variable theming.** `tailwind.config.ts` maps Tailwind color tokens (e.g. `bg-background`, `text-foreground`) to HSL CSS variables defined in `app/globals.css`. Dark mode is class-based (`darkMode: ["class"]`), toggled by `ThemeProvider` in `components/theme-provider.tsx`.
- **shadcn/ui component model.** UI primitives live in `components/ui/` and are owned by this repo (not node_modules). Edit them directly to customize.
- **`@/` path alias** maps to the project root (configured in `tsconfig.json`).

### Component layout

| File | Role |
|---|---|
| `app/layout.tsx` | Root layout, metadata, ThemeProvider wrapper |
| `app/page.tsx` | Composes all section components |
| `components/Navigation.tsx` | Fixed nav, theme toggle and mobile menu |
| `components/Hero.tsx` | Name, stack, CTAs and CV download |
| `components/AgentPanel.tsx` | Hero panel: MCP server, agent orchestration, LLM evaluation |
| `components/About.tsx` | Bio and stats |
| `components/Impact.tsx` | Problem → solution → result cases (`CASES` array) |
| `components/ConversationDemo.tsx` | Interactive demo; rules live in `lib/conversation-evaluator.ts` |
| `components/Experience.tsx` | Career timeline (`EXPERIENCES` array) |
| `components/Projects.tsx` | Project cards (`PROJECTS` array; `url` is optional) |
| `components/Skills.tsx` | Grouped technical skills (`SKILLS` array) |
| `components/Certifications.tsx` | Platzi diplomas |
| `components/Contact.tsx` | Form → WhatsApp redirect |
| `components/footer.tsx` | Footer |
| `lib/utils.ts` | `cn()` helper (clsx + tailwind-merge) |

### When to use `"use client"`

Only components that use browser APIs (`document`, `window`), React state/hooks, or event handlers need the `"use client"` directive. Pure display components should remain Server Components.

## Project context

- **Owner:** Santiago Rodríguez — Full Stack Developer based in Bogotá, Colombia
- **Origin:** Generated and synced via [v0.dev](https://v0.dev); deployed to Vercel
- **Stack focus:** .NET Core, React, Next.js, TypeScript, SQL Server
