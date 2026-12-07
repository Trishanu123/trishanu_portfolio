# Trishanu Roy — Portfolio

Personal portfolio site built with React 19, Vite, Tailwind CSS 3 and framer-motion.

## Design

A "circuit board" look: solder-mask green background, gold accents, silkscreen-white
text. Colours are named tokens in `tailwind.config.js` (`ink`, `board`, `line`,
`gold`, `trace`, `silk`, `muted`, `dim`). Headings use Archivo (expanded, via the
`font-display` class) and body text uses IBM Plex Sans.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the Vite dev server                     |
| `npm run build`     | Production build into `dist/`                 |
| `npm run preview`   | Serve the production build locally            |
| `npm run typecheck` | Type-check the project with `tsc`             |

## Editing content

All text content (projects, experience, education, skills, achievements,
impact items, Hasthavani showcase) lives in `src/constants.tsx`. Pages in
`src/pages/` render from it.

Every inner page starts with `src/components/PageHeader.tsx`. Link labels
("Watch video", "Read LinkedIn post", "View code") are derived from the URL in
`src/utils/links.ts`.

Images hosted on Cloudinary are automatically resized and served in modern
formats via `optimizedImage()` in `src/utils/image.ts`.

## Notes

- Routing uses `HashRouter` (`/#/projects`), so the site works on any static
  host without rewrite rules.
- `src/pages/About.tsx` exists but is not routed.
