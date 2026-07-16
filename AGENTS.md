# AGENTS.md

This document provides an overview of the project structure for developers and AI agents working on this codebase.

## Project Overview

A personal portfolio site for King Kadooh — Web Developer, Cyber Security Specialist, and Web3/DeFi professional. Built with TanStack Start and deployed on Netlify.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components (`src/components/ui`) |
| Content | Content Collections (type-safe markdown) |
| Forms | Netlify Forms |
| Language | TypeScript 5.9 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── content
│   ├── education
│   │   └── code-school.md          # Education/certifications entry
│   ├── jobs
│   │   ├── initech-junior.md        # Freelance Web Developer
│   │   ├── job-2.md                 # Cyber Security Specialist
│   │   ├── crypto-strategist.md     # DeFi/Airdrop/Trading
│   │   └── tutor-promoter.md        # Coaching & promotion
│   └── projects
│       ├── portfolio-site.md        # Web dev work
│       ├── task-manager.md          # Security audit work
│       ├── defi-research.md         # DeFi/airdrop research
│       └── web3-coaching.md         # Coaching program
├── public
│   ├── contact.html                 # Static skeleton form for Netlify Forms build-time detection
│   └── favicon.ico
├── src
│   ├── components/ui                # Card, Badge, Checkbox, HoverCard, Separator (Radix + Tailwind)
│   ├── lib/utils.ts                  # cn() class-merging helper
│   ├── routes
│   │   ├── __root.tsx                # Root layout: nav header, footer, SEO meta
│   │   ├── index.tsx                 # Home: hero, platforms, about, skills, interests, CTA
│   │   ├── work.tsx                  # Work page, powered by the `projects` content collection
│   │   ├── resume.tsx                # Resume: summary, experience, education, skills
│   │   └── contact.tsx               # Contact form (Netlify Forms)
│   ├── router.tsx
│   └── styles.css
├── content-collections.ts            # Zod schemas: jobs, education, projects
├── netlify.toml                      # Build command, publish dir, dev server settings
└── package.json
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`. `__root.tsx` wraps every page with the shared nav and footer.

### Content Collections

Resume/work content lives as markdown with frontmatter in `content/`, validated by the Zod schemas in `content-collections.ts`, and queried via `allJobs`, `allEducations`, `allProjects` imports from `content-collections`.

### Netlify Forms

The contact form in `src/routes/contact.tsx` submits via AJAX to `/contact.html`, a static skeleton in `public/` that Netlify's build bot scans to register the form. Do not remove `public/contact.html` or the `form-name`/honeypot fields without keeping both the component and skeleton in sync.

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
```

## Conventions

- Components: PascalCase. Routes: kebab-case files.
- Tailwind utility classes throughout; `cn()` helper for conditional merging.
- Strict TypeScript, `@/*` path alias for `src/*`.
- Content edits (jobs, education, projects) should be made in `content/*.md`, not hardcoded in route components.
