<script setup lang="ts">
import { computed } from "vue";

interface Props {
  slug: string;
  credit?: "off" | "on";
  height?: number;
  title?: string;
}

const props = withDefaults(defineProps<Props>(), {
  credit: "off",
  height: 520,
  title: "Home project sizing calculator",
});

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const safeSlug = computed(() => {
  const s = String(props.slug ?? "").trim().toLowerCase();
  return SLUG_RE.test(s) ? s : "concrete";
});

const creditMode = computed(() => (props.credit === "on" ? "on" : "off"));

const iframeSrc = computed(
  () => `https://instabids.ai/us/embed/calculators/${safeSlug.value}?credit=${creditMode.value}`
);
</script>

<template>
  <div class="embed-shell" :data-credit="creditMode">
    <iframe
      :src="iframeSrc"
      :title="props.title"
      width="100%"
      :height="props.height"
      loading="lazy"
      referrerpolicy="no-referrer"
      sandbox="allow-scripts allow-forms allow-same-origin"
      class="embed-frame"
    />
    <p v-if="creditMode === 'on'" class="credit-line">
      Powered by
      <a
        href="https://instabids.ai/us/calculators"
        target="_blank"
        rel="nofollow noopener noreferrer"
      >
        InstaBids
      </a>
    </p>
  </div>
</template>

<style scoped>
.embed-shell {
  width: 100%;
}
.embed-frame {
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background: #ffffff;
}
.credit-line {
  margin: 0.45rem 0 0;
  font-size: 0.78rem;
  color: #64748b;
}
.credit-line a {
  color: #0f766e;
}
</style>
