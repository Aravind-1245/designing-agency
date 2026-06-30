# Pixelforge Studio — Design Agency Homepage

A modern, responsive Design Agency homepage built with Next.js 14 App Router and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: GitHub Pages (static export)

## Features

- Hero section with animated gradient background and stats
- Services section with 4 cards (UI/UX, Web Dev, Branding, Digital Marketing)
- Portfolio grid with 6 projects and hover effects
- Contact form with validation and success state
- Dark mode toggle (persisted in localStorage)
- SEO metadata via Next.js Metadata API
- Fully responsive (mobile-first)

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

This generates a static `out/` folder (configured via `output: 'export'` in next.config.js).

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Design agency homepage"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/des-agency.git
git push -u origin main
```

## Deploy to GitHub Pages

### Option A — gh-pages package (recommended, one command)

```bash
npm run build
npm run deploy
```

This runs `next build` (exports to `out/`), adds a `.nojekyll` file, and pushes to the `gh-pages` branch automatically.

Then go to:  
**GitHub repo → Settings → Pages → Source: Deploy from branch → Branch: gh-pages → / (root)**

Your site will be live at:  
`https://YOUR_USERNAME.github.io/des-agency/`

> **Note**: Update `basePath` in `next.config.js` to match your repo name:
> ```js
> basePath: '/des-agency',
> ```

### Option B — GitHub Actions (auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
          enable_jekyll: false
```

Push this file to `main` and GitHub Actions will deploy automatically on every push.

## Assumptions & Notes

- Contact form simulates submission (no backend). In production, wire it to a service like Formspree or EmailJS.
- Portfolio thumbnails use CSS gradients (no external image dependencies).
- Dark mode preference is saved to `localStorage`.
