# Divyal Padalkar — DevOps Portfolio

Fresh, recruiter-friendly portfolio built with **React 18 + Vite + Framer Motion + OGL (WebGL Orb)**.

## Stack
- React 18 + Vite
- Framer Motion — section animations, stagger, hover
- OGL — interactive WebGL orb background (Hero)
- react-type-animation — typewriter in hero
- react-intersection-observer — scroll-triggered animations
- Lucide React — icons
- Plus Jakarta Sans + Syne + JetBrains Mono — Google Fonts

## Quick start

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option B — GitHub → Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to vercel.com → New Project → Import the repo
3. Framework Preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy ✓

## Project structure

```
src/
  components/
    Navbar.jsx          — sticky nav, mobile menu
    Hero.jsx            — orb bg, typewriter, CTAs
    OrbBackground.jsx   — WebGL OGL orb (light theme)
    About.jsx           — terminal card + stat grid
    Skills.jsx          — skill group cards
    Experience.jsx      — Hisan Labs + Widesoftech
    Projects.jsx        — DevOps / SRE / DevSecOps tabs
    Certifications.jsx  — AWS + Anthropic certs
    Contact.jsx         — link cards + CTA
    Footer.jsx
  App.jsx
  main.jsx
  index.css             — design tokens + globals
public/
  favicon.svg
vercel.json             — SPA routing fix
```

## Add your resume PDF
Drop `Divyal_Padalkar_Resume.pdf` into `/public/` so the "Download Resume" button in Hero works.
