<script setup lang="ts">
import { ref } from "vue";

const CALCULATORS = [
  { slug: "concrete", label: "Concrete" },
  { slug: "roof-squares", label: "Roof Squares" },
  { slug: "btu-hvac-sizing", label: "HVAC BTU" },
  { slug: "deck-boards", label: "Deck Boards" },
  { slug: "fence-materials", label: "Fence Materials" },
  { slug: "paint", label: "Paint" },
  { slug: "drywall", label: "Drywall" },
  { slug: "gravel", label: "Gravel" },
] as const;

const calcSlug = ref<string>(CALCULATORS[0].slug);
</script>

<template>
  <main class="page">
    <header>
      <h1 style="margin: 0 0 0.35rem">Home Project Sizing &amp; Scope Starter (Nuxt 3)</h1>
      <p class="muted" style="margin: 0">
        MIT Nuxt 3 + Vue 3 + TypeScript starter combining keyless zero-cookie material calculators
        and 47 offline bilingual Open Home Quote Standard (OHQS v1) scope forms. Strictly physical
        quantities and structured scopes — zero invented prices.
      </p>
    </header>

    <section class="card no-print">
      <h2 style="margin: 0 0 0.2rem">Material &amp; Sizing Calculator</h2>
      <p class="muted" style="margin: 0">
        Keyless, cookie-free calculators with attribution off by default (<code>credit="off"</code>).
      </p>
      <div class="row">
        <button
          v-for="item in CALCULATORS"
          :key="item.slug"
          type="button"
          :class="['btn', { active: calcSlug === item.slug }]"
          @click="calcSlug = item.slug"
        >
          {{ item.label }}
        </button>
      </div>
      <div style="margin-top: 1rem">
        <CalculatorEmbed :slug="calcSlug" credit="off" />
      </div>
    </section>

    <ScopeSheetBuilder />

    <footer class="footer no-print">
      MIT open-source starter maintained by <strong>InstaBids Labs, Inc.</strong>
      (<a href="https://instabids.ai" target="_blank" rel="nofollow noopener noreferrer">instabids.ai</a>).
      Discover live calculator slugs at
      <a
        href="https://instabids.ai/us/calculators/index.json"
        target="_blank"
        rel="nofollow noopener noreferrer"
      >
        instabids.ai/us/calculators/index.json
      </a>
      and explore the
      <a
        href="https://github.com/instabids/open-home-quote-standard"
        target="_blank"
        rel="noopener noreferrer"
      >
        Open Home Quote Standard (OHQS v1)
      </a>.
    </footer>
  </main>
</template>

<style>
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --ink: #0f172a;
  --muted: #475569;
  --border: #e2e8f0;
  --accent: #0f766e;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: var(--bg);
  color: var(--ink);
  line-height: 1.5;
}

.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1rem 4rem;
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.35rem;
  margin-top: 1.25rem;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.muted {
  color: var(--muted);
  font-size: 0.92rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.btn {
  border: 1px solid var(--border);
  background: #ffffff;
  color: var(--ink);
  padding: 0.45rem 0.85rem;
  border-radius: 8px;
  font-size: 0.88rem;
  cursor: pointer;
}

.btn:hover {
  border-color: var(--accent);
}

.btn.active {
  background: var(--accent);
  color: #ffffff;
  border-color: var(--accent);
}

.select,
.input {
  padding: 0.5rem 0.7rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.92rem;
  background: #ffffff;
  color: var(--ink);
}

.select {
  width: 100%;
  max-width: 440px;
}

.input {
  flex: 1 1 260px;
}

.q-box {
  border-top: 1px solid var(--border);
  padding: 0.9rem 0;
}

.q-box:first-child {
  border-top: none;
}

.footer {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  color: var(--muted);
  font-size: 0.85rem;
}

.footer a {
  color: var(--accent);
}

@media print {
  body {
    background: #ffffff;
  }
  .no-print {
    display: none !important;
  }
  .card {
    border: 1px solid #cbd5e1;
    break-inside: avoid;
  }
}
</style>
