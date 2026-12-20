# K. Shreekar Patra — Portfolio

A dark, responsive BI + Data Engineering + Analytics Engineering portfolio built with Next.js, React, Tailwind CSS and Lucide icons.

## Included sections
- Home / Hero
- About
- Technical Skills
- Projects
- Professional Experience
- Certifications
- Achievements
- Resume download
- Contact

## Before publishing
1. Add your LinkedIn URL and GitHub URL in `app/page.tsx` (contact section).
2. Place your latest resume PDF at `public/Shreekar_Patra_Resume.pdf`.
3. Add authorized, anonymized Power BI screenshots and project architecture diagrams.
4. Replace planned project descriptions with implementation details after completing those projects.
5. Review all claims and client confidentiality restrictions.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Build static export
```bash
npm run build
```
The `out/` folder can be deployed to GitHub Pages. Alternatively, connect this repository to Vercel for automatic deployments.

## GitHub Pages note
For a repository site (username.github.io/repository-name), configure the appropriate `basePath` and `assetPrefix` in `next.config.mjs` before deployment. For a user site (username.github.io), no repository subpath is needed.
