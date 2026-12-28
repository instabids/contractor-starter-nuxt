# AGENTS.md — contractor-starter-nuxt

Instructions for AI coding agents customizing or extending this Nuxt 3 + Vue 3 starter.

- **Default attribution off:** Keep `credit="off"` as the default on `<CalculatorEmbed>`. Only show neutral `"Powered by InstaBids"` with `rel="nofollow noopener noreferrer"` when `credit="on"` is explicitly passed.
- **Zero telemetry:** Keep `telemetry: false` in `nuxt.config.ts` and never add analytics, tracking pixels, or cookies to calculator embeds or OHQS forms.
- **Zero invented prices:** Calculators and scope forms collect physical dimensions, material quantities, and structured project requirements only — never invent contractor prices or cost ranges.
- **Live calculator discovery:** Discover valid calculator slugs from `https://instabids.ai/us/calculators/index.json`.
