# Resume Website Template

[简体中文](README.zh.md) | English

A bilingual (Chinese / English) personal resume website built with **Next.js**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui**.

Features: dark/light theme toggle, language switcher, animated hero text, project showcase cards, profile timeline, and a responsive layout.

## Preview

**Chinese (中文)**

![Resume Website Template Preview - Chinese](preview.gif)

**English**

![Resume Website Template Preview - English](preview-en.gif)

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + CSS variables |
| UI Primitives | shadcn/ui |
| Animations | Framer Motion |

## Quick Start

```bash
# 1. Clone
git clone https://github.com/septhirothss/resume-website-template.git
cd resume-website-template

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Fork & Customize

After forking, update these files with your own information:

### Personal info
| File | What to change |
|---|---|
| `data/profile.ts` | Name, phone, email, location, education, major |
| `data/career.ts` | `BIRTH_YEAR`, `FIRST_WORK_YEAR` |
| `app/layout.tsx` | Page `<title>` and `description` metadata |

### Resume content
| File | What to change |
|---|---|
| `data/experience.ts` | Work experience and education entries |
| `data/projects.ts` | Project showcase items |
| `data/skills.ts` | Skill categories and proficiency |

### Copy / wording
| File | What to change |
|---|---|
| `data/i18n/zh.ts` | Chinese UI copy and about-section paragraphs |
| `data/i18n/en.ts` | English UI copy and about-section paragraphs |

### Avatar
Replace `data/avatar-placeholder.svg` with your own photo (`.jpg` or `.png`), then update the import path in `components/ui/avatar-upload.tsx`:

```ts
// components/ui/avatar-upload.tsx
import defaultAvatar from "@/data/your-photo.jpg";
```

## Build & Deploy

```bash
# Production build (static export)
npm run build

# Preview production output locally
npm run start
```

The project is pre-configured for **static export** (`output: "export"` in `next.config.js`), so the `out/` directory can be deployed directly to GitHub Pages, Vercel, Netlify, or any static host.

### Deploy to Vercel (recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push your fork to GitHub.
2. Import the repo in Vercel.
3. No extra configuration needed — Vercel auto-detects Next.js.

### Deploy to GitHub Pages

1. In `next.config.js`, set `basePath` to your repo name if needed.
2. Run `npm run build` and push the `out/` directory to the `gh-pages` branch, or use the [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages) GitHub Action.

## License

MIT — feel free to use and adapt for your own resume.
