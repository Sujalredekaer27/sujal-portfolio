# Sujal Redekar – Portfolio

Personal portfolio built with **React 19**, **Vite 7** and **Tailwind CSS 4**.
Includes dark mode, scroll-spy navigation and a fully data-driven layout.

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build in /dist
npm run preview  # preview the build
npm run lint
```

## Replace the placeholders

| File | What to put there |
| --- | --- |
| `public/profile.jpg` | Your photo (portrait, ~4:5) |
| `public/resume.pdf` | Your real resume |
| `public/favicon.ico` | Your favicon |
| `public/projects/*.png` | Project screenshots (hidden automatically if missing) |
| `src/assets/images/coding.jpg` | Image shown in the About section |

## Edit your content

Most content lives in plain JS files, so you rarely need to touch components:

- `src/utils/constants.js` – name, role, contact details, stats, education, quote
- `src/data/projects.js` – project cards (links, tags, colours)
- `src/data/skills.js` – skill cards
- `src/data/achievements.js` – achievement cards
- `src/data/certificates.js` – certificates (add a `url` to show a link)
- DSA heatmap – loaded live from `leetcard.jacoblin.cool` using the LeetCode username in `src/utils/constants.js` (`DSA_STATS.username`). It updates by itself.
- The "225+ LeetCode Problems Solved" number in the stats strip is typed by hand (`STATS` in `src/utils/constants.js`).
- `src/data/socialLinks.js` – GitHub / LinkedIn / LeetCode / email

## Structure

```
src/
  components/   page sections (Navbar, Hero, Stats, About, ...)
  data/         content
  hooks/        useTheme, useScrollSpy
  utils/        constants
```

## Deploy

Works out of the box on Vercel / Netlify / GitHub Pages
(build command `npm run build`, output directory `dist`).
