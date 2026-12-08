# Legacy Portfolio - Steven Kemendics

This repository contains the original developer portfolio built with Node.js, Express and EJS. The source is kept for historical reference.

- [Current portfolio website](https://portfolio-2a6d.onrender.com/)
- [Current portfolio source code](https://github.com/STU6266/portfolio)

## Original Portfolio Highlights

- Resume/profile page with recruiter-facing summary and featured projects
- Projects overview with stable desktop overlays and mobile-safe direct actions
- Project detail pages for:
  - PrintTune
  - unrealDice
  - Speed Dungeon
- Filament Finder data/filtering project
- Browser Hangman learning project
- Contact flow using a modal and `mailto:` fallback
- Lightweight smoke test for important routes

## Featured Projects

### PrintTune

Work-in-progress local-first advisory platform for FDM 3D printers.

- Tech: Electron, React, TypeScript, SQLite, FTS5, Ollama, JSON Schema, Ajv, Zod
- Scope: structured printer/slicer/filament/calibration data, deterministic diagnostics, local knowledge search and German-first local AI guidance
- Note: Alpha/WIP only; read-only with respect to printers, firmware, slicer profiles and imported source files
- Repo: https://github.com/STU6266/PrintTune

### unrealDice

React/TypeScript PWA for managing reusable dice groups, play sessions, local roll history and safe import/export backups.

- Tech: React, TypeScript, Vite, PWA, browser storage
- Live demo: https://unrealdice.onrender.com
- Repo: https://github.com/STU6266/unreal-dice

### Speed Dungeon

Static browser dungeon game with age-based content, room logic, timers, mobile controls, hidden-object rooms and a boss fight flow.

- Tech: HTML, CSS, JavaScript, JSON
- Live demo: https://speed-dungeon.onrender.com
- Repo: https://github.com/STU6266/speed-dungeon

## Legacy Routes

The [legacy host](https://steven-portfolio-fuw2.onrender.com/) returns permanent HTTP 301 redirects for the original portfolio pages. The destinations below are paths on the current portfolio website.

| Legacy path | Current path |
| --- | --- |
| `/` | `/` |
| `/resume` | `/resume` |
| `/projects` | `/work` |
| `/about` | `/about` |
| `/reiter`, `/interspar`, `/mcdonalds` | `/experience` |
| `/projects/printtune` | `/work/printtune` |
| `/projects/unrealdice` | `/work/unrealdice` |
| `/projects/speed-dungeon` | `/work/speed-dungeon` |
| `/projects/handcrafted-haven` | `/work/handcrafted-haven` |
| `/filament` | `/work/filament-finder` |
| `/projects/ffki-alpha`, `/projects/board-game-intelligence-api`, `/filament/add`, `/hangman` | `/` |

The legacy host still serves the legal disclosure at `/impressum`, the uptime check at `/health` and static files such as `/data/filaments.json`. The `POST /api/filaments` endpoint still uses its existing write configuration, with writes disabled by default on public hosting. Unknown URLs return HTTP 404.

## Run Locally

```bash
git clone https://github.com/STU6266/portfolio-pro.git
cd portfolio-pro
npm install
npm start
```

Open:

```text
http://localhost:3000
```

## Test

```bash
npm test
```

The smoke test starts the Express server and checks every redirect, its destination and the behavior of the retained routes.

## Tech Stack

- Node.js
- Express
- EJS
- HTML/CSS
- Vanilla JavaScript
- JSON data

## Project Structure

```text
portfolio-pro/
|-- server.js
|-- package.json
|-- controllers/
|   `-- siteController.js
|-- routes/
|   |-- legacyRedirects.js
|   `-- siteRoute.js
|-- public/
|   |-- css/
|   |-- js/
|   |-- data/
|   `-- images/
|-- views/
|   |-- partials/
|   |-- resume.ejs
|   |-- projects.ejs
|   |-- project-printtune.ejs
|   |-- project-ffki-alpha.ejs
|   |-- project-board-game-api.ejs
|   |-- project-unrealdice.ejs
|   |-- project-speed-dungeon.ejs
|   |-- filament.ejs
|   |-- filament-add.ejs
|   |-- hangman.ejs
|   `-- about.ejs
|-- scripts/
|   `-- smoke-test.js
`-- docs/
    `-- github-profile-readme.md
```

## Notes

This portfolio is intentionally simple. It avoids heavy frontend frameworks and focuses on readable server-rendered pages, real project evidence and maintainable structure.
