# Shreeram Kumar Kushwaha — Mobile App Developer Portfolio

[![Website](https://img.shields.io/badge/Website-shreeramkushwaha.com.np-10b981?style=flat)](https://shreeramkushwaha.com.np/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-kshreeram9-0077b5?style=flat)](https://www.linkedin.com/in/kshreeram9)
[![GitHub](https://img.shields.io/badge/GitHub-kshreeram813-181717?style=flat)](https://github.com/kshreeram813)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Personal portfolio website for **Shreeram Kumar Kushwaha**, a Mobile App Developer with 3+ years of production experience across native Android (Kotlin, Java, XML UI), cross-platform Flutter (Dart), hardware POS payment SDKs (Nexgo, PAX), and cryptographic security (JWE, certificate-based authentication).

## Overview

The site is a responsive single-page web application built with React, TypeScript, Vite, and Tailwind CSS. All profile, experience, skills, personal project, and commercial work data is centralized in a single typed module for straightforward maintenance.

### Sections

- **Hero:** Identity, role, location, key specializations, portrait dossier, resume PDF download, and direct contact links.
- **About:** Core engineering competencies across native Android, Flutter, POS payment hardware integrations, and security.
- **Technical Skills:** Eight skill categories with interactive category filtering.
- **Professional Experience:** Reverse-chronological career history for OmniPayments Software Pvt Ltd and Telestratum Networks Pvt Ltd.
- **Personal Projects:** Independent applications (`MoneyCalc`, `ImageToolkit`, and `Split Money App`).
- **Professional Work:** Commercial applications built within employer engineering teams (`OmniBank App`, `Omni Wallet`, `OmniMerchant POS`, `PaddleSport Booking App`, and `Chit Chat AI`).
- **Education and Certifications:** Academic background at Vel Tech and Udemy credentials.
- **Contact:** Email and phone actions with clipboard copy, LinkedIn, GitHub, location, and time zone.

## Technology stack

- **UI Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Typography:** Inter and JetBrains Mono (via Google Fonts)
- **SEO & Metadata:** Canonical tags, Open Graph, Twitter Card, Schema.org `ProfilePage` / `Person` JSON-LD, `robots.txt`, `sitemap.xml`, `site.webmanifest`, and custom `404.html`

## Project structure

```text
├── public/
│   ├── assets/
│   │   └── Shreeram-Kushwaha-Resume.pdf    # Current resume PDF
│   ├── images/
│   │   ├── shreeram-portrait.webp          # Web-optimized portrait (800x1066)
│   │   └── shreeram-portrait.jpg           # JPEG fallback & social preview image
│   ├── 404.html                            # Static 404 page with noindex
│   ├── _headers                            # Security & cache headers for Cloudflare Pages
│   ├── robots.txt                          # Crawler directives & sitemap reference
│   ├── site.webmanifest                    # Web app manifest
│   └── sitemap.xml                         # XML sitemap
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── EducationAndCertifications.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── PersonalProjects.tsx
│   │   ├── ProfessionalWork.tsx
│   │   ├── Skills.tsx
│   │   └── SocialIcons.tsx
│   ├── data/
│   │   └── portfolioData.ts                # Typed content & resume data
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html                              # Metadata, Open Graph, JSON-LD
├── netlify.toml                            # Optional Netlify build config
├── package.json
├── tsconfig.json
├── vite.config.ts
└── LICENSE
```

## Prerequisites

- Node.js 18 or newer (tested on Node.js 24)
- npm 9 or newer

## Local development

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/ha-re-ram/shreeram-portfolio.git
   cd shreeram-portfolio
   npm install
   ```

2. Start the development server on port `5173`:

   ```bash
   npm run dev
   ```

   Open `http://localhost:5173` in your browser. The dev server binds to `0.0.0.0` so you can also preview it from mobile devices on the same local network.

3. Run TypeScript typechecking:

   ```bash
   npm run typecheck
   ```

4. Build the production bundle into `dist/`:

   ```bash
   npm run build
   ```

5. Preview the production bundle locally on port `4173`:

   ```bash
   npm run preview
   ```

## Updating portfolio content

- **Text, experience, projects, skills, and links:** Edit [src/data/portfolioData.ts](src/data/portfolioData.ts).
- **Resume PDF:** Replace [public/assets/Shreeram-Kushwaha-Resume.pdf](public/assets/Shreeram-Kushwaha-Resume.pdf) keeping the same filename, or update `PERSONAL_INFO.resumePath` in `src/data/portfolioData.ts` and `public/sitemap.xml`.
- **SEO & social tags:** Update canonical URLs, descriptions, or JSON-LD in [index.html](index.html), [public/sitemap.xml](public/sitemap.xml), and [public/robots.txt](public/robots.txt).

## Deploying to Cloudflare Pages

1. Push the repository to GitHub (`main` branch).
2. In the Cloudflare Dashboard, open **Workers & Pages** > **Create** > **Pages** > **Connect to Git** and select `shreeram-portfolio`.
3. Set the build configuration:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy the site, then open **Custom domains** and bind `shreeramkushwaha.com.np` (and `www.shreeramkushwaha.com.np` if desired, redirecting to the apex domain).
5. After the domain is live over HTTPS, submit `https://shreeramkushwaha.com.np/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Troubleshooting

- **Mobile preview cannot reach the local dev server:** Ensure both devices are on the same Wi-Fi network without client isolation enabled and allow TCP port `5173` in your local firewall.
- **Stale resume PDF after updating:** The `_headers` file sets a 1-hour cache (`max-age=3600, must-revalidate`) on `/assets/*.pdf`. Purge the Cloudflare cache if immediate propagation is needed.

## License

Licensed under the [MIT License](LICENSE).
