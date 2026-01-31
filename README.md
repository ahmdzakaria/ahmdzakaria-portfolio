# Ahmad Zakaria — Portfolio (Nuxt 4)

Personal portfolio site built with **Nuxt 4** + **Tailwind CSS**.

## Requirements
- Node.js 18+ (recommended: latest LTS)
- npm / pnpm / yarn

## Install
```bash
npm install
```

## Run (Development)
```bash
npm run dev
```
Open: http://localhost:3000

## Build (Production)
```bash
npm run build
npm run preview
```

## Project Structure (Nuxt 4)
Nuxt 4 uses `app/` as the default **srcDir**. That means:
- `~` and `@` aliases point to `app/`
- `~~` and `@@` aliases point to the project root

Current structure:
```
app/
  assets/
  components/
  data/
  pages/
  app.vue
public/
nuxt.config.ts
```

## Notes
- Portfolio data is in: `app/data/portfolio.ts`
- Global CSS is loaded from: `app/assets/css/main.css` via `nuxt.config.ts`
- If you zip/upload the project, **exclude** `.nuxt/` and `node_modules/` (they are regenerated after install).


## Project Preview Images
Project cards support a preview image.

- Placeholder previews are in: `public/previews/`
- The mapping is set in: `app/data/portfolio.ts` via `image: "/previews/..."`

To use your own screenshots:
1. Put screenshots in `public/previews/` (e.g. `scroll-toggle.png`)
2. Update `image` in `app/data/portfolio.ts`
