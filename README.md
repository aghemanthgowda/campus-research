# Campus Research

A premium research submission and peer-review portal for universities. Students submit projects and papers; faculty and senior peers screen, track, and approve them — all with a transparent, end-to-end review timeline.

Built as a polished, front-end-only portfolio project. Every interaction works with simulated client-side state — there is no backend.

**A Nexum Projects project.**

---

## Features

- **Sticky navbar** with an inline SVG logo mark and a primary "Submit research" call to action.
- **Hero + live stats** — submissions (540+), departments (12), reviewers (48) and approval rate.
- **Submissions dashboard** — a table (desktop) / card grid (mobile) of research submissions with:
  - Live search by title or author
  - Department and status filters that update the list instantly
  - A detail drawer showing abstract, authors, department, keywords, a status timeline, and reviewer notes
- **Submit Research flow** — a modal with a validated multi-field form (title, author, email, department, abstract, keywords), inline error messages, a simulated submit, and a polished success state with a generated tracking ID (copy to clipboard). Closes on ESC or overlay click.
- **How it works** — the four-stage review pipeline: Submit → Screen → Peer review → Decision.
- **Departments overview** — cards with active submission counts and faculty leads.
- **Footer** — © 2026 Campus Research · A Nexum Projects build.
- Proper metadata, Open Graph tags, and an SVG favicon.
- Fully responsive, accessible, dark-themed, with no horizontal scroll.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS v3](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) icons
- `next/font` (Inter + Poppins)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Scripts

| Script          | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Serve the production build      |
| `npm run lint`  | Run ESLint                      |

## Project structure

```
src/
  app/
    layout.tsx        # Root layout, fonts, metadata
    page.tsx          # Home page (renders HomeClient)
    globals.css       # Tailwind + base styles
  components/
    HomeClient.tsx    # Navbar, hero, sections, footer, modal/drawer state
    Dashboard.tsx     # Search + filters + submissions table/cards
    SubmitModal.tsx   # Validated submission form + success state
    SubmissionDrawer.tsx
    StatusBadge.tsx
    Logo.tsx
  lib/
    data.ts           # Deterministic sample data
public/
  favicon.svg
```

## Notes

All sample data is deterministic — no `Math.random()` or `Date.now()` at render time — to keep server and client markup identical and avoid hydration mismatches.

---

© 2026 Campus Research · A Nexum Projects build
