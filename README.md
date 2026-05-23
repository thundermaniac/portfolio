# Hariharan SM — Portfolio

A fast, recruiter-focused portfolio built with Next.js 14, Tailwind CSS, and Framer Motion. Dark theme with cyan accents.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Deploy (free)

**Vercel (recommended)**
1. Push this folder to a GitHub repository.
2. Go to vercel.com → New Project → import the repo.
3. Click Deploy. Vercel auto-detects Next.js — no config needed.

Your site goes live at `https://<your-project>.vercel.app`.

## Where to edit content

All content lives directly in the components — no separate data files:

| What | File |
|------|------|
| Name, intro, stats, social links | `components/Hero.jsx` |
| Projects (VIDES, VMS, Step2TNCDBR) | `components/Projects.jsx` |
| Skills by category | `components/Skills.jsx` |
| Work history, education, languages | `components/Experience.jsx` |
| Contact details + form | `components/Contact.jsx` |
| Footer links | `components/Footer.jsx` |
| Colors & fonts | `app/globals.css`, `tailwind.config.js` |
| SEO / page title | `app/layout.jsx` |

## Notes

- The contact form opens the visitor's email client via `mailto:` — no backend or signup needed. If you later want submissions sent automatically, services like Formspree or Web3Forms drop in with a few lines.
- Colors are defined as Tailwind theme tokens in `tailwind.config.js` (`cyan`, `ink`, `panel`, etc.). Change them in one place to re-skin the whole site.
