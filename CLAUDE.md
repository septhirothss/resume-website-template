# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development commands

- Install deps: `npm install`
- Start dev server: `npm run dev`
- Production build: `npm run build`
- Start production server: `npm run start`
- Lint: `npm run lint`

### Tests

- There is currently no test runner configured in `package.json` (no `test` script).
- Before adding tests, choose and configure a framework first (e.g. Vitest or Jest + React Testing Library).

### shadcn / React Bits component install

This repo is configured with a React Bits registry in `components.json`. When adding components through shadcn CLI, use a local npm cache path to avoid permission issues:

- `npm_config_cache="./.npm-cache" npx shadcn@latest add <component-source>`

## Architecture overview

- **Framework**: Next.js App Router with React + TypeScript strict mode.
- **Entry point**: `app/page.tsx` renders a single-page resume UI composed of section components.
- **Layout shell**: `app/layout.tsx` sets metadata and global HTML/body structure.
- **Styling**:
  - Tailwind CSS with design tokens defined as CSS variables in `app/globals.css`.
  - Dark/light theme is class-based (`:root.light`) and toggled via `ThemeProvider`.
  - Shared UI primitives follow shadcn conventions under `components/ui/*`.

## Runtime state and data flow

- `ThemeProvider` (`lib/theme.tsx`):
  - Stores theme in `localStorage` key `resume-theme`.
  - Adds/removes `light` class on `document.documentElement`.
- `LanguageProvider` (`lib/i18n.tsx`):
  - Provides `language`, `setLanguage`, and dictionary object `t` via context.
  - Dictionaries come from `data/i18n/zh.ts` and `data/i18n/en.ts`.
- `app/page.tsx` composes providers in this order:
  - `ThemeProvider` → `LanguageProvider` → page sections.

## UI composition

- Main sections are in `components/sections/*` (hero/about/skills/experience/projects/contact).
- Header/navigation is in `components/layout/site-header.tsx` and links to section anchors.
- Section content is mostly data-driven from `data/*`:
  - `profile.ts`, `skills.ts`, `experience.ts`, `projects.ts`.
- Animated text effects used in hero are implemented as reusable UI components:
  - `components/ui/split-text.tsx`
  - `components/ui/text-type.tsx`

## Conventions to follow

- Use path alias `@/*` (configured in `tsconfig.json`) for imports.
- Keep reusable primitives/components in `components/ui`.
- Keep locale-specific copy in dictionary files (`data/i18n/*`) and domain data in `data/*`.
- Keep sections as client components when they use context/hooks/animation libraries.
