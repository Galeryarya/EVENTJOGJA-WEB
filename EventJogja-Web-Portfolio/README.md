# EventJogja Web

A responsive event discovery and management frontend prototype for Yogyakarta. Built with React, TypeScript, Vite and Tailwind CSS, based on a Figma Make design.

## Features

- Event discovery, search, category filters and event details
- Registration and contact form interfaces
- Administrative dashboard with sample analytics and payment records
- Responsive public pages and reusable UI components

## Getting started

Requires Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Production bundle: `npm run build`.

## Structure

| File | Responsibility |
| --- | --- |
| `src/app/App.tsx` | Application navigation |
| `src/app/Pages.tsx` | Public pages |
| `src/app/Admin.tsx` | Admin dashboard |
| `src/app/Components.tsx` | Shared interface components |
| `src/app/Data.ts` | Sample event and chart data |
| `src/app/Types.ts` | Shared TypeScript types |
| `src/styles/` | Theme and styling |

## Demo limitations

All events, organizers, people, statistics and payment records are illustrative, not verified listings or actual affiliations. Contact details are placeholders. Forms and admin navigation are frontend demonstrations; no backend, database, real authentication or payment processing is included. Some admin sections are placeholders. Images are loaded from external Unsplash URLs.

## Credits

Original design exported from Figma Make. See [ATTRIBUTIONS.md](ATTRIBUTIONS.md) for third-party assets and components.

Portfolio: [Galeryarya](https://github.com/Galeryarya).
