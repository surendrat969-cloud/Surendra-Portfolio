# Surendra Reddy — Personal Portfolio Website

Personal creative & engineering portfolio for **Surendra Reddy**, B.Tech Computer Science and Engineering (AI & ML) student at **REVA University, Bengaluru** (Class of 2027).

Showcases three independent student/concept projects (each hosted in its own separate GitHub repository):
1. **[Finova-Banking-App](https://github.com/surendrat969-cloud/Finova-Banking-App)** — Mobile Banking UI/UX Prototype
2. **[FinSight-Financial-Dashboard](https://github.com/surendrat969-cloud/FinSight-Financial-Dashboard)** — SaaS Financial Analytics Dashboard
3. **[PayWave-Fintech-Branding](https://github.com/surendrat969-cloud/PayWave-Fintech-Branding)** — FinTech Brand Identity & Marketing Creatives

## Preview Screenshots

Stored in the [`screenshots/`](./screenshots/) directory:
- `01-hero-desktop.png` — Hero section & editorial profile photo placeholder
- `02-projects-desktop.png` — Project cards linking to independent repositories
- `03-mobile-view.png` — Responsive mobile navigation & layout
- `04-full-page.png` — Full vertical page walkthrough

## Features

- **Dark / Light Theme Toggle** persisted in `localStorage`.
- **Responsive Navigation** with smooth scrolling and mobile drawer.
- **Interactive Project Case Study Modal** with palette chips, problem/approach/status breakdowns, deliverable highlights, and direct GitHub links.
- **Real Project Thumbnails** generated from actual builds of Finova, FinSight, and PayWave (`public/images/`).
- **Working Contact Section** with click-to-copy email, LinkedIn, GitHub, and a validated draft email composer (opens default mail client via `mailto:`).
- **Profile Photo Placeholder** ready to swap with a headshot in `public/images/`.

> **Updating Live Demo URLs:** After deploying each project to Vercel or Netlify, add the live URLs to the `liveDemoUrl` fields in `src/data/portfolioData.ts`. Live demo buttons automatically appear when URLs are configured.

## Technologies Used

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion**
- **Lucide React**

## Folder Structure

```text
Surendra-Portfolio/
├── public/images/        # Project thumbnails (captured from actual builds)
├── screenshots/          # Captured portfolio screenshots
├── src/
│   ├── components/       # ProjectModal
│   ├── data/             # Profile details, project metadata & skills
│   ├── App.tsx           # Full portfolio layout, theme toggle & contact form
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml
├── vercel.json
├── package.json
└── README.md
```

## Installation & Local Development

```bash
npm install
npm run dev
```

Default dev URL: `http://localhost:5175`.

## Production Build

```bash
npm run build
npm run preview
```

## Free Deployment (Vercel or Netlify)

- **Vercel:** Import `Surendra-Portfolio`, preset `Vite`, build `npm run build`, output `dist`.
- **Netlify:** Connect repo — `netlify.toml` handles build, publish directory, and redirects.

## Contact

- **Email:** [surendrat969@gmail.com](mailto:surendrat969@gmail.com)
- **LinkedIn:** https://linkedin.com/in/surendra-reddy-a6baa23b5
- **GitHub:** https://github.com/surendrat969-cloud
