# Surendra Reddy — Personal Portfolio Website

Personal UI/UX, graphic design, and frontend engineering portfolio for **Surendra Reddy** — B.Tech CSE (AI & ML), **REVA University, Bengaluru** (Class of 2027, CGPA **8.1/10**).

Showcases **exactly three independent student/concept projects** (each in its own separate GitHub repository):
1. **[Finova-Banking-App](https://github.com/surendrat969-cloud/Finova-Banking-App)** — Banking App UI/UX
2. **[FinSight-Financial-Dashboard](https://github.com/surendrat969-cloud/FinSight-Financial-Dashboard)** — Financial Analytics Dashboard
3. **[PayWave-Fintech-Branding](https://github.com/surendrat969-cloud/PayWave-Fintech-Branding)** — FinTech Branding

## Preview Screenshots

Stored in the [`screenshots/`](./screenshots/) directory:
- `01-hero-desktop.png` — Hero section & profile photo placeholder
- `02-projects-desktop.png` — Three featured project cards with real build thumbnails
- `03-mobile-view.png` — Responsive mobile layout (`390×844`)
- `04-tablet-768x1024.png` — Responsive tablet layout (`768×1024`)
- `05-full-page.png` — Full vertical walkthrough (Home → About → Education → Skills → Internship Experience → Projects → Contact)

## Website Sections & Features

- **Home:** Hero headline, introduction, editorial profile photo placeholder, `View My Work` & `Contact Me` CTAs, and quick project preview strip.
- **About Me:** Focus areas, career goals, and design/AI/engineering interests.
- **Education:** B.Tech CSE (AI & ML), REVA University, Expected Graduation `2027`, **CGPA `8.1/10`**, and relevant coursework.
- **Skills:** 7 balanced categories spanning UI/UX, Graphic Design, AI & Generative AI, Frontend, Programming, Data Visualization, and Tools.
- **Internship Experience:** Honest internship-readiness section noting active search for first corporate internship (no fabricated employers).
- **My Projects:** Interactive case-study modal with palette chips, problem/approach/status cards, deliverable highlights, real thumbnails (`public/images/`), and direct GitHub links. *(Live Demo buttons stay hidden until verified deployment URLs are added to `src/data/portfolioData.ts`.)*
- **Contact:** Email (`surendrat969@gmail.com`) and Phone (`+91 9390500413`) with click-to-copy buttons, LinkedIn, GitHub, and validated `mailto:` draft composer.
- **Dark / Light Theme Toggle** persisted in `localStorage` and responsive mobile menu.

## Technologies Used

- **React 18** + **TypeScript**
- **Vite 6** (with manual `motion` chunk)
- **Tailwind CSS 3**
- **Framer Motion**
- **Lucide React**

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

- **Vercel:** Import `Surendra-Portfolio`, preset `Vite`, build `npm run build`, output `dist` (`vercel.json` included).
- **Netlify:** Connect repo — `netlify.toml` handles build, publish directory, and SPA redirects.

## Contact

- **Email:** [surendrat969@gmail.com](mailto:surendrat969@gmail.com)
- **Phone:** +91 9390500413
- **LinkedIn:** https://linkedin.com/in/surendra-reddy-a6baa23b5
- **GitHub:** https://github.com/surendrat969-cloud
