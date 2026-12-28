# Contractor & Home-Project Starter (Nuxt 3 + Vue 3 + TypeScript)

An MIT open-source **Nuxt 3 + Vue 3 + TypeScript** starter for residential contractors and homeowner project portals, pre-wired with:

- **Keyless Sizing Calculators** via `<CalculatorEmbed>` (`https://instabids.ai/us/embed/calculators/*?credit=off`, zero cookies, zero API keys, attribution off by default).
- **47 Bilingual OHQS v1 Scope Forms** via [`@ohqs/schema`](https://github.com/instabids/open-home-quote-standard) (English + Spanish conditional branching, printable `@media print` scope sheet, local JSON export).
- **Static Deployment Ready** via `nuxt generate` (live demo on GitHub Pages, Nuxt telemetry disabled).

- **Live Demo:** [instabids.github.io/contractor-starter-nuxt](https://instabids.github.io/contractor-starter-nuxt/)
- **Pure-Math JS/TS Library:** [instabids/home-project-calculators-js](https://github.com/instabids/home-project-calculators-js)

Maintained by **InstaBids Labs, Inc.** ([instabids.ai](https://instabids.ai)).

> **Product boundary:** All calculators compute physical dimensions, engineering sizing, and material quantities only — never invented dollar prices.

## Quick Start

```bash
npm install
npm run dev
```

Type-check and generate static HTML in `.output/public/`:

```bash
npm run typecheck
npm run generate
```

## Customization

- Swap calculator slugs in `app.vue` using any live slug from `https://instabids.ai/us/calculators/index.json`.
- Attribution stays off by default (`credit="off"`). If you explicitly pass `credit="on"`, `<CalculatorEmbed>` renders neutral text (`"Powered by InstaBids"`) with `rel="nofollow noopener noreferrer"`.

## License

Starter code: [MIT License](LICENSE). Bundled OHQS question wording: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) via `@ohqs/schema`.
