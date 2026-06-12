# CGPA Path

**Plan your CGPA before it is too late.**

CGPA Path is a free, static-first, SEO-optimized microtool website for Indian college students. Calculate SGPA, CGPA, and plan future semesters to reach your target CGPA.

🌐 **Domain:** [cgpapath.com](https://cgpapath.com)

## Features

- 🎯 **Target CGPA Planner** — Find the SGPA you need in remaining semesters
- 📊 **SGPA Calculator** — Calculate from subjects, credits, and grades
- 🧮 **CGPA Calculator** — Calculate from semester-wise SGPA
- 📈 **CGPA ↔ Percentage Converter** — Standard Indian conversion
- ✏️ **Grade Point Calculator** — Quick single-subject calculation
- 📚 **SEO Guides** — Articles on SGPA, CGPA, and academic planning

## Tech Stack

- **Framework:** [Astro](https://astro.build) v6 (static output)
- **Styling:** [Tailwind CSS](https://tailwindcss.com) v4
- **Language:** TypeScript
- **No backend** — all calculations run client-side
- **localStorage** — saved calculations persist in browser

## Getting Started

### Prerequisites

- Node.js 22+ (LTS recommended)
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser.

### Build

```bash
npm run build
```

Static output goes to `./dist/`.

### Preview Production Build

```bash
npm run preview
```

## Deployment

### Cloudflare Pages

1. Connect your Git repository to Cloudflare Pages
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set Node.js version: `22`
5. Deploy

### Vercel

1. Import your repository on Vercel
2. Framework preset will auto-detect as Astro
3. Build command: `npm run build`
4. Output directory: `dist`
5. Deploy

### Netlify

1. Connect your repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

## Configuration

Copy `.env.example` to `.env` and update:

```env
PUBLIC_SITE_URL=https://cgpapath.com
PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Google Analytics

Replace `G-XXXXXXXXXX` in `src/layouts/BaseLayout.astro` with your GA4 Measurement ID. Uncomment the GA script tags.

### Google AdSense

Add your AdSense script in `src/layouts/BaseLayout.astro`. Individual ad slots are placed throughout the site as `<AdSlot>` components — follow the comments in each component to insert your ad unit code.

## Project Structure

```
src/
├── components/       # Reusable UI components
├── layouts/          # Page layouts (Base, Tool, Guide)
├── lib/              # Shared logic (calculations, storage, analytics, constants)
├── pages/            # All routes
│   ├── tools/        # Calculator pages
│   ├── guides/       # SEO guide articles
│   └── *.astro       # Static pages (about, contact, privacy, terms)
├── styles/           # Global CSS
public/
├── robots.txt
└── favicon.svg
```

## SEO

- ✅ Unique title & meta description per page
- ✅ Open Graph tags
- ✅ Canonical URLs
- ✅ Auto-generated sitemap (`/sitemap-index.xml`)
- ✅ robots.txt
- ✅ Structured data (WebSite, FAQPage, SoftwareApplication, Article, BreadcrumbList)
- ✅ Semantic HTML
- ✅ Fast static pages (excellent Core Web Vitals)

## License

All rights reserved © CGPA Path
