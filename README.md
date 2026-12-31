# Yomif Chala — Developer Portfolio

A modern, responsive, **multilingual personal portfolio** for **Yomif Chala** (Information Systems student at Haramaya University & aspiring Full-Stack Developer), built with **React**, **Vite**, and a **Gemini AI assistant** powered by **Vercel Serverless Functions**.

---

## Features

- **Trilingual Support (`EN` · `OM` · `AM`):** Full interface translation across **English**, **Afaan Oromo**, and **Amharic** (including all projects, certificates, ARIA labels, chatbot copy, and dynamic `<html lang>` + `<title>`), persisted in `localStorage`.
- **Obsidian Dark & Slate Light Themes:** High-contrast dark mode (`#0a0a0c` + emerald `#34d399`) and crisp light mode (`#f1f4f8` + white elevated cards + deep emerald `#059669`), saved in `localStorage` with a flash-free theme init script.
- **Custom Floating UI:**
  - Streamlined 5-link floating glass navbar (`About`, `Skills`, `Projects`, `Certificates`, `Contact`) with active section tracking.
  - Custom styled language dropdown (`Globe` icon, code badges, smooth popover, keyboard accessible).
  - Top reading-progress bar, subtle scroll-reveal animations (`prefers-reduced-motion` aware), and floating back-to-top button.
- **Featured Projects & Filters:**
  - Category tabs (`All`, `Full-Stack`, `Web Dev`, `Networking`, `Design`).
  - Full-width flagship **Buli Polytechnic College Portal** card with the real college emblem, plus **Personal Portfolio**, **Apple Website Clone** (real multi-product webpage preview), **Networking Lab**, and **Graphic Design** showcase.
  - Direct **GitHub** links on public repositories.
- **Interactive Certificate Viewer:** Preview thumbnails with an accessible on-page lightbox modal (Escape/click-outside to close, scroll lock, focus restoration).
- **Gemini AI Portfolio Assistant:**
  - Floating **`Ask AI`** chatbot answering both general questions and questions about Yomif in English, Afaan Oromo, or Amharic.
  - Secured behind `/api/chat` (`api/chat.js`) so the API key stays strictly server-side, with automatic model fallback (`gemini-3.5-flash-lite` → `gemini-3.1-flash-lite` → `gemini-3.8-flash`).
  - Built-in offline fallback responder if the API isn't configured or temporarily unavailable.
- **Mobile-First Performance:** Compact mobile spacing, 3-column mobile stat row, `100dvh` chat panel, `16px` mobile input (prevents iOS auto-zoom), lazy-loaded previews, and zero external icon libraries.

---

## Featured Projects

| Project | Category | Stack | Repository |
| :--- | :--- | :--- | :--- |
| **Buli Polytechnic College Portal** | Full-Stack | PHP, MySQL, JavaScript, CSS3 | [Buli-College-Web](https://github.com/yomchala1/Buli-College-Web) |
| **Personal Portfolio** | Web Dev | React, CSS3, Vite | [yomifchala-portfolio](https://github.com/gemachistesfaye/yomifchala-portfolio) |
| **Apple Website Clone** | Web Dev | HTML5, CSS3 | [website](https://github.com/yomchala1/website) |
| **Networking Lab** | Networking | Cisco, Packet Tracer | — |
| **Graphic Design** | Design | Photoshop, Illustrator | — |

---

## Tech Stack

- **Frontend:** React 19, Vite 8, modern CSS3 (custom properties, Grid, Flexbox)
- **Typography:** Plus Jakarta Sans, Inter, and Noto Sans Ethiopic (via Google Fonts)
- **AI Endpoint:** Vercel Serverless Function (`api/chat.js`) + Google Gemini API (`generateContent`)
- **Linting:** ESLint 10

---

## Project Structure

```text
yomifchala-portfolio/
├── api/
│   └── chat.js            # Vercel Serverless Function for Gemini AI
├── public/
│   ├── Certificates/      # Certificate images
│   ├── favicon.svg        # Custom Y. favicon
│   ├── yom.png            # Profile portrait
│   └── project-*.jpg      # Project preview images
├── src/
│   ├── App.jsx            # Main app, translations, modals, chatbot UI
│   ├── App.css            # Design system, dark/light themes, responsive styles
│   ├── index.css          # Base reset & reduced-motion rules
│   └── main.jsx           # React entry point
├── .env.example           # Environment variable template (safe to commit)
├── eslint.config.js       # ESLint config (browser + Node rules for api/)
├── index.html             # SEO, Open Graph tags, Google Fonts, theme init
├── package.json           # Dependencies & npm scripts
└── vite.config.js         # Vite config + dev-only /api/chat middleware
```

---

## Getting Started Locally

### 1. Clone & install
```bash
git clone https://github.com/gemachistesfaye/yomifchala-portfolio.git
cd yomifchala-portfolio
npm install
```

### 2. *(Optional)* Enable live Gemini AI locally
Copy `.env.example` to `.env.local` (already ignored by `.gitignore`) and add your key from [Google AI Studio](https://aistudio.google.com/app/apikey):

```env
GEMINI_API_KEY=your_api_key_here
# Optional: override the default model
# GEMINI_MODEL=gemini-3.5-flash-lite
```

> Never commit `.env.local` or expose your API key inside frontend files (`src/`).

### 3. Run the dev server
```bash
npm run dev
```

*(Vite includes a dev-only server middleware for `/api/chat`, so live Gemini replies work right inside `npm run dev` when `.env.local` is set — and fall back cleanly to built-in answers if not.)*

### 4. Lint & build
```bash
npm run lint
npm run build
npm run preview
```

---

## Deploying to Vercel

1. Import this repository at [vercel.com](https://vercel.com) (Vite is detected automatically).
2. Open **Project Settings → Environment Variables** and add:
   - `GEMINI_API_KEY` = your Google AI Studio API key
   - *(Optional)* `GEMINI_MODEL` = `gemini-3.5-flash-lite`
3. Deploy — `api/chat.js` runs automatically as a serverless function at `/api/chat`.

---

## Contact

- **Email:** [yomchala1@gmail.com](mailto:yomchala1@gmail.com)
- **Phone:** [+251 92 139 4946](tel:+251921394946)
- **Location:** Finfinnee, Oromia, Ethiopia
- **GitHub:** [github.com/yomchala1](https://github.com/yomchala1)
- **LinkedIn:** [linkedin.com/in/yomchala1](https://www.linkedin.com/in/yomchala1)
- **Telegram:** [t.me/Yomi53](https://t.me/Yomi53)
- **Facebook:** [facebook.com/yomchala1](https://www.facebook.com/yomchala1)

---

## License

MIT License

Copyright (C) 2026 Yomif Chala
