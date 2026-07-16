# King Kadooh — Portfolio

Personal portfolio site for King Kadooh: Web Developer, Cyber Security Specialist, Bybit affiliate, and Web3/DeFi enthusiast. Showcases platforms/socials, work history, resume, skills, and a contact form.

## Tech Stack

- [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router)
- Vite 7
- Tailwind CSS 4 with Radix UI-based components
- [Content Collections](https://www.content-collections.dev/) for type-safe markdown (jobs, education, work items)
- Netlify Forms for the contact form
- Deployed on Netlify

## Project Structure

- `src/routes/index.tsx` — home page (hero, platforms/socials, about, skills, interests)
- `src/routes/work.tsx` — work history, sourced from `content/projects/*.md`
- `src/routes/resume.tsx` — résumé (summary, experience, education, skills)
- `src/routes/contact.tsx` — contact form
- `content/` — markdown content for jobs, education, and work entries

See `AGENTS.md` for a full architecture breakdown.

## Running Locally

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Building

```bash
npm run build
```
