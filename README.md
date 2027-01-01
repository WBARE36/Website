# Portfolio

Personal portfolio site, built with Astro and GSAP.

## Run it locally

```bash
npm install
npm run dev
```

## Where things live

| What | Where |
|---|---|
| Name, intro, contact links, categories, sections on or off | `src/config.ts` |
| Projects, one file each | `src/content/projects/` |
| New project template | `src/content/projects/_template.md` |
| Certificates (switched off for now) | `src/content/certificates/` |
| Screenshots and videos | `public/projects/<project-file-name>/` |
| Colours and fonts | `src/styles/global.css` |

Every push to `main` builds and publishes the site through GitHub Actions.
