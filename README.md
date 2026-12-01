# Vishal Yadav — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**. Designed with a dark-first editorial aesthetic (`#09090B`) inspired by Vercel and Linear, paired with a persisted dark/light theme toggle.

## ✨ Highlights

- **Dark & Light Theme**: Defaults to deep obsidian (`#09090B`) with persisted theme switching via `localStorage`.
- **Sticky Scroll-Spy Navigation**: Smooth scrolling, animated active-section indicator (`layoutId`), mobile drawer, and direct links to GitHub, LinkedIn, and LeetCode.
- **Animated Hero & Resume Preview**: Rotating role titles (`Frontend Developer`, `Full Stack Developer`, `Problem Solver`), replaceable profile frame, and a printable/downloadable Resume Modal (Print / Save as PDF & Markdown export).
- **Verified Projects Showcase**: Interactive category filtering (`All`, `Full Stack`, `Frontend`, `AI / ML`), project detail modal with architecture highlights & repository screenshots (`Outreach-Hub`, `AI Image Generator`, `Cold Email Generator`).
- **Live GitHub Integration**: Fetches live public profile metadata and repositories from the GitHub REST API (`api.github.com/users/vishal-1459`) with graceful fallback caching and contribution activity graph.
- **Experience & Credentials**: Timeline covering frontend training at **NeuroSharp Software Pvt. Ltd.**, **JECRC Toastmasters** leadership (VPPR for two terms, Area & District contests), **B.Tech IT at JECRC Foundation**, **HackerRank SQL (Intermediate)**, and **Walmart USA Advanced Software Engineering Job Simulation (Forage)**.
- **Validated Contact Form**: Client-side validation, one-click email copy, and `mailto:` dispatch.

## 🛠️ Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS (`@tailwindcss/vite`)
- **Animations**: Framer Motion (`MotionConfig` with `reducedMotion="user"`)
- **Icons**: Lucide React + custom SVG brand icons
- **Linting**: Oxlint

## 📁 Project Structure

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/projects/       # Profile avatar & verified project screenshots
│   ├── components/
│   │   ├── About.jsx
│   │   ├── BackToTop.jsx
│   │   ├── BrandIcons.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── GithubSection.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── ProjectPreview.jsx
│   │   ├── Projects.jsx
│   │   ├── ResumeModal.jsx
│   │   ├── SectionHeader.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   ├── experience.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   └── useTheme.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js `>= 18`
- npm

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite local development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run `oxlint` across the project |

## 👤 Connect

- **GitHub**: [github.com/vishal-1459](https://github.com/vishal-1459)
- **LinkedIn**: [linkedin.com/in/vishal-yadav-112790213](https://linkedin.com/in/vishal-yadav-112790213)
- **LeetCode**: [leetcode.com/u/9OJfcKHz4j](https://leetcode.com/u/9OJfcKHz4j/)
- **Email**: [vishalyadav.it26@gmail.com](mailto:vishalyadav.it26@gmail.com)
