# Kishan Karthik — Personal Portfolio

Personal portfolio website for **Kishan Karthik**, Computer Science & Engineering undergraduate at **Adi Shankara Institute of Engineering and Technology**, showcasing projects across web development, ESP32 IoT systems, and Python/DSA.

## Features

- **Responsive Single-Page Layout**: Hero, About Me, Interactive Skills Matrix, Experience Timeline, Projects with interactive explorers (AquaPulse & FloraNet), Education & Certifications, and Contact form.
- **Dark & Light Theme**: Dark mode by default with persistent Light/Dark switching.
- **Interactive Visuals**: Pointer-reactive dot-grid canvas, scroll-triggered reveal animations, and interactive technical previews for AquaPulse and FloraNet.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (`main` branch).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will automatically build and publish your site on every push to `main`.
