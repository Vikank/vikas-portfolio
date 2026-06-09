# Vikas Gupta — Portfolio

Personal portfolio website for Vikas Gupta, Senior Flutter Developer.

**Live Site**: [vikas-portfolio.vercel.app](https://vikas-portfolio.vercel.app)

## Tech Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS + CSS Variables
- React Three Fiber + drei (3D Hero)
- Framer Motion (animations)
- Lucide React (icons)
- Google Fonts: Playfair Display + DM Sans

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Deploy to Vercel

1. Push this repo to GitHub
2. Visit https://vercel.com → New Project → Import your repo
3. Framework: Next.js (auto-detected) — no changes needed
4. Click Deploy

✅ Your site goes live at yourname.vercel.app
✅ app-ads.txt is served at yourdomain.com/app-ads.txt (no config needed)

### Custom domain:
Vercel Dashboard → Project → Settings → Domains → Add domain

### Redeploy after changes:
Just `git push` to main — Vercel auto-deploys.

## Key Files

| File | Purpose |
|------|---------|
| `public/app-ads.txt` | Google AdMob verification |
| `public/robots.txt` | SEO crawler permissions |
| `components/HeroCanvas.tsx` | React Three Fiber 3D scene |
| `app/globals.css` | Design system / color palette |
