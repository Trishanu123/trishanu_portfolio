# Trishanu Roy — Portfolio

Personal portfolio site built with React 19, Vite, Tailwind CSS 3, framer-motion
and react-three-fiber (for the hero particle field).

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

Images hosted on Cloudinary are automatically resized and served in modern
formats via `optimizedImage()` in `src/utils/image.ts`.

## Notes

- Routing uses `HashRouter` (`/#/projects`), so the site works on any static
  host without rewrite rules.
- `src/pages/About.tsx` exists but is not routed.
