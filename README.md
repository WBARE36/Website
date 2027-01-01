# Portfolio

Personal portfolio of Wahid Billah, built with Astro, GSAP and Three.js.

## Run it locally

```bash
npm install
npm run dev
```

## Where things live

| What | Where |
|---|---|
| Name, contact links, project tracks | `src/config.ts` |
| Publications and research interests | `src/data/research.ts` |
| Field Notes | `src/data/notes.ts` |
| Projects, one file each | `src/content/projects/` |
| New project template | `src/content/projects/_template.md` |
| Notebooks shown on project pages | `public/notebooks/` |
| Photo for the About page | `public/about/wahid.jpg` |
| Colours, fonts, light and dark themes | `src/styles/global.css` |

Every push to `main` builds and publishes the site through GitHub Actions.
