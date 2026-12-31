# Yomif Chala — Portfolio

Personal portfolio website built with **React** and **Vite**, featuring full multilingual support in **English**, **Afaan Oromo**, and **Amharic**.

## Features

- **Obsidian Dark & Alabaster Light Theme:** Crisp neutral dark mode (`#0a0a0c`) and light mode (`#fafafa`) with emerald accents and a persistent toggle (`localStorage`).
- **Multilingual UI:** Switch smoothly between English (`en`), Afaan Oromo (`om`), and Amharic (`am`), persisted in `localStorage` with `<html lang>` synced dynamically.
- **Sticky Navigation & Active Section Tracking:** Highlights the current section as you scroll (`IntersectionObserver`).
- **Services & Grouped Skills:** Clear service cards plus skills organized across Web Development, Database & Data, Networking, and Design & Tools.
- **Filterable Projects & Certificate Lightbox:** Category filter tabs for projects plus certificate previews with an interactive modal viewer.
- **Scroll-Reveal & Sharp SVG Icons:** Subtle entrance animations (respecting `prefers-reduced-motion`), custom inline SVG icons, one-click copy email, and a floating back-to-top button.

## Tech Stack

- React 19
- Vite 8
- CSS3 (custom properties, CSS Grid, Flexbox)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## License

MIT License

Copyright (C) 2026 Yomif Chala
