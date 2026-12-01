# Allam Poornesh · Product Management Portfolio

A React + Vite portfolio positioning Allam Poornesh as an aspiring AI Product Manager, with business-facing experience, engineering depth, and AI research. The site distinguishes professional responsibilities, internal work, personal projects, academic research, and planned PM artifacts.

## Portfolio structure

- Home and About
- Product Experience
- Featured Projects
- Product Management Journey
- AI & Technical Expertise
- Research & Publications
- Experience
- Education & Certifications
- Contact

The existing resume is served from `public/Allam_Poornesh_Resume.pdf`. Its path is configurable in `src/data/portfolio.js`; set `profile.resumePath` to `null` to hide the download link.

## Update portfolio content

Most portfolio content lives in `src/data/portfolio.js`: profile details, navigation, product experience, projects, PM journey, skills, research, work experience, education, and certifications.

To add a project, add an object to `projects` with a unique `id`, category, product context (`problem`, `audience`, `insight`, and `solution`), features, contribution, technologies, status, limitations, and only verified links. Project presentation is shared by `src/components/ProjectCard.jsx`.

To publish a future PM case study, add an item to `journey.planned` with a title, description, a status other than `Coming Soon`, and a `sections` object. Use the exact field names from `caseStudyFields` for keys and write only completed, evidence-backed content. `src/components/CaseStudyCard.jsx` renders populated sections and keeps planned entries clearly marked.

## Local development

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## GitHub Pages deployment

The Vite configuration targets the repository's user-site root. The existing `npm run deploy` script builds the site and publishes `dist/` through `gh-pages`; deployment credentials and GitHub Pages settings must already be configured. This repository's deployment was not verified as live during this update.

## Contact

- Email: [2200049139ece@gmail.com](mailto:2200049139ece@gmail.com)
- GitHub: [Poornesh-git](https://github.com/Poornesh-git)
- LinkedIn: [Allam Poornesh](https://www.linkedin.com/in/poornesh-allam/)
