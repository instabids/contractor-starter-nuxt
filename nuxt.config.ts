export default defineNuxtConfig({
  compatibilityDate: "2025-03-01",
  devtools: { enabled: false },
  telemetry: false,
  ssr: true,
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || "/",
    head: {
      htmlAttrs: { lang: "en" },
      title: "Contractor & Home-Project Starter (Nuxt 3 + OHQS v1)",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "MIT Nuxt 3 + Vue 3 starter combining keyless zero-cookie sizing calculators and 47 offline bilingual Open Home Quote Standard (OHQS v1) scope forms.",
        },
      ],
    },
  },
  nitro: {
    prerender: {
      routes: ["/"],
    },
  },
});
