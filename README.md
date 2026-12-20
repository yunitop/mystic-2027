# 🔮 Mystic 2027 · Daily Tarot & Fortune

A sleek, dark-gold, purely static **2027 Daily Tarot & Fortune** web app — no build step, no backend, zero serverless functions.

**Live:** https://mystic-2027.vercel.app/

## Features

- **Interactive 3-Card Tarot Spread** (Love · Wealth · Career & Luck) — 22 Major Arcana with custom SVG tarot art, smooth 3D flip animation, upright/reversed meanings, advice, and a combined daily message.
- **Daily draw saved per day** in `localStorage` (returns the same reading today; "Draw Again" reshuffles).
- **Shareable result** — one-tap copy, Share on X, native share (Web Share API) and a downloadable **1080×1350 result image** drawn on canvas.
- **2027 Zodiac Fortune** — choose your sun sign for a personalized 2027 forecast: lucky colors, lucky numbers, a 12-month energy meter with peak months, and Love / Career / Wealth advice. Add a birth year for the Chinese zodiac animal + element (Year of the Fire Goat 丁未 in 2027) and a birth-year number.
- **5 languages** in a compact top dropdown: English (default) · 한국어 · 日本語 · 中文 · Tiếng Việt (`?lang=ko` also works).
- **Rich SEO / AdSense-ready content** — Tarot & 2027 Zodiac Guide, 22 Major Arcana list, FAQ (with FAQPage + WebApplication JSON-LD), Open Graph image, sitemap, robots.
- **Google AdSense** — `ca-pub-8178038610908076` meta tag + async script in `<head>`, `/ads.txt`, and a 5-language `/privacy.html`.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, SEO meta, JSON-LD, AdSense tags |
| `styles.css` | Dark-gold theme, 3D flip cards, responsive layout |
| `data-i18n.js` | UI strings, guide, FAQ, months/elements (5 languages) |
| `data-tarot.js` | 22 Major Arcana — SVG symbols, names, meanings (5 languages) |
| `data-zodiac.js` | 12 signs — 2027 forecasts, lucky colors, energy (5 languages) |
| `app.js` | Tarot draw, daily save, share/canvas image, zodiac fortune, i18n |
| `privacy.html` | Privacy policy (AdSense) with 5-language summary |
| `og-image.png` | 1200×630 social preview |
| `ads.txt`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.svg`, `vercel.json` | Static site config |

## Notes

- All personalization stays in the browser (`localStorage`: language, today's cards, sign, birth year). Nothing is sent to a server.
- For entertainment and self-reflection only.
- Deploy: Vercel project preset **Other** with empty Build / Output / Install commands — pure static files, **0 serverless functions**.
