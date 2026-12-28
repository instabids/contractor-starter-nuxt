<script setup lang="ts">
import { computed, ref } from "vue";
import { getForm, listForms, visibleQuestions } from "@ohqs/schema";

const NOT_SURE = { en: "Not sure", es: "No estoy seguro" } as const;
const catalog = listForms();

const packId = ref("roof.replacement");
const lang = ref<"en" | "es">("en");
const answers = ref<Record<string, string>>({});

const form = computed(() => getForm(packId.value));
const questions = computed(() => visibleQuestions(packId.value, answers.value));

function onPackChange(event: Event) {
  const target = event.target as HTMLSelectElement;
  packId.value = target.value;
  answers.value = {};
}

function setAnswer(questionId: string, value: string) {
  answers.value = { ...answers.value, [questionId]: value };
}

function printSheet() {
  if (typeof window !== "undefined") {
    window.print();
  }
}

function exportJson() {
  const clean: Record<string, string> = {};
  for (const q of questions.value) {
    if (answers.value[q.id]) {
      clean[q.id] = answers.value[q.id];
    }
  }
  const payload = {
    schema_version: form.value.schema_version,
    pack_id: form.value.pack_id,
    pack_version: form.value.pack_version,
    language: lang.value,
    answers: clean,
  };
  if (typeof window === "undefined") return;
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${form.value.pack_id}-scope.json`;
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <section class="card">
    <div class="header-row">
      <div>
        <h2 style="margin: 0 0 0.2rem">Structured Project Scope Sheet (OHQS v1)</h2>
        <p class="muted" style="margin: 0">
          {{
            lang === "en"
              ? "Answers stay local in your browser until you print or download JSON."
              : "Sus respuestas permanecen en su navegador hasta imprimir o descargar JSON."
          }}
        </p>
      </div>
      <div class="row no-print" style="margin-top: 0">
        <button
          type="button"
          :class="['btn', { active: lang === 'en' }]"
          @click="lang = 'en'"
        >
          English
        </button>
        <button
          type="button"
          :class="['btn', { active: lang === 'es' }]"
          @click="lang = 'es'"
        >
          Español
        </button>
      </div>
    </div>

    <div class="no-print" style="margin-top: 0.9rem">
      <select
        aria-label="Project scope pack"
        class="select"
        :value="packId"
        @change="onPackChange"
      >
        <option v-for="item in catalog" :key="item.pack_id" :value="item.pack_id">
          {{ item.pack_id }} ({{ item.job_mode }})
        </option>
      </select>
    </div>

    <div style="margin-top: 0.75rem">
      <div v-for="q in questions" :key="q.id" class="q-box">
        <div class="muted">{{ q.label[lang] }}</div>
        <p style="font-weight: 600; margin: 0.3rem 0">{{ q.ask[lang] }}</p>

        <div v-if="q.answer.type === 'choice'" class="row">
          <button
            v-for="opt in q.answer.options"
            :key="opt.en"
            type="button"
            :class="['btn', { active: (answers[q.id] ?? '') === opt[lang] }]"
            @click="setAnswer(q.id, opt[lang])"
          >
            {{ opt[lang] }}
          </button>
          <button
            type="button"
            :class="['btn', { active: (answers[q.id] ?? '') === NOT_SURE[lang] }]"
            @click="setAnswer(q.id, NOT_SURE[lang])"
          >
            {{ NOT_SURE[lang] }}
          </button>
        </div>

        <div v-else class="row">
          <input
            class="input"
            type="text"
            :value="answers[q.id] ?? ''"
            :placeholder="lang === 'en' ? 'Enter details' : 'Ingrese detalles'"
            @input="setAnswer(q.id, ($event.target as HTMLInputElement).value)"
          />
          <button
            type="button"
            :class="['btn', { active: (answers[q.id] ?? '') === NOT_SURE[lang] }]"
            @click="setAnswer(q.id, NOT_SURE[lang])"
          >
            {{ NOT_SURE[lang] }}
          </button>
        </div>
      </div>
    </div>

    <div class="row no-print" style="margin-top: 1.2rem">
      <button type="button" class="btn active" @click="printSheet">
        {{ lang === "en" ? "Print Scope Sheet" : "Imprimir Hoja" }}
      </button>
      <button type="button" class="btn" @click="exportJson">
        {{ lang === "en" ? "Download JSON" : "Descargar JSON" }}
      </button>
    </div>
  </section>
</template>
