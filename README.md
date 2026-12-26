# Sidcore · The Anatomy of Software

Sidhant Kumar’s portfolio uses the Next.js App Router with a static export to GitHub Pages. The HTML contains every project, contact link and résumé link. The optional scroll animation uses 121 pre-rendered WebP frames, with no 3D runtime or remote font dependency.

## Development

Use Node 20.9 or later and run `npm ci`, then `npm run dev`. The page and profile metadata are in `src/app`. The artwork and animation controller are in `public/frames` and `public/worktable.js`. Keep the two public résumé PDFs identical so older links continue working.

## Checks

Run `npm run lint`, `npm run build`, `npx tsc --noEmit` and `node scripts/verify.mjs`. The last check reads the exported files in `out/`.

Check the orange cube, the CodeAutopsy key, the MockMorph drawer, the FleetSync detour and the contact links. Test the footer slider, backwards scrolling, keyboard navigation and direct links to `#work`, `#mockmorph`, `#fleetsync`, `#about` and `#contact`. Reduced motion, small screens and data-saving connections use a stacked layout with five stills. It also works with JavaScript disabled.

## Publishing

The Pages workflow deploys pushes to `main` and supports manual dispatch. Review changes on a separate branch. The export assumes the domain root at https://sidcore.in/.
