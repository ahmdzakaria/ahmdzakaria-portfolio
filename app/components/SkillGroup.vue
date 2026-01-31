<script setup lang="ts">
type SkillCard = {
  title: string;
  desc: string;
  items: string[];
  // SVG path string (biar gampang)
  iconPath: string;
};

const props = withDefaults(
  defineProps<{
    frontend?: string[];
    backend?: string[];
    aiml?: string[];
  }>(),
  {
    frontend: () => [],
    backend: () => [],
    aiml: () => [],
  },
);

const cards = computed<SkillCard[]>(() => [
  {
    title: "Frontend",
    desc: "UI, layout, component",
    items: props.frontend ?? [],
    iconPath: "M4 7h16M4 12h16M4 17h16M7 9h4",
  },
  {
    title: "Backend",
    desc: "API, database, auth",
    items: props.backend ?? [],
    iconPath:
      "M7 7c0-1.1 2.2-2 5-2s5 .9 5 2-2.2 2-5 2-5-.9-5-2Zm0 0v10c0 1.1 2.2 2 5 2s5-.9 5-2V7M7 12c0 1.1 2.2 2 5 2s5-.9 5-2",
  },
  {
    title: "AI/ML",
    desc: "Model, data, evaluation",
    items: props.aiml ?? [],
    iconPath: "M12 3l7 4v6c0 5-3.5 8-7 8s-7-3-7-8V7l7-4Zm-3 9l2 2 4-5",
  },
]);

function itemCount(items: string[] | undefined) {
  return Array.isArray(items) ? items.length : 0;
}
</script>

<template>
  <section id="skills" class="space-y-4">
    <div class="flex items-end justify-between gap-3">
      <h2 class="text-xl font-semibold tracking-tight">Skills</h2>
      <p class="text-sm text-white/60">Grouped by focus</p>
    </div>

    <div class="grid gap-4 md:grid-cols-3">
      <article
        v-for="c in cards"
        :key="c.title"
        class="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_0_0_1px_rgba(255,255,255,0.03)]"
      >
        <!-- Header -->
        <header class="flex items-start justify-between gap-3">
          <div class="flex items-start gap-3">
            <div
              class="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="h-5 w-5 text-emerald-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path :d="c.iconPath" />
              </svg>
            </div>

            <div>
              <h3 class="text-lg font-semibold leading-tight">{{ c.title }}</h3>
              <p class="mt-1 text-sm text-white/65">{{ c.desc }}</p>
            </div>
          </div>

          <span
            class="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/80"
          >
            {{ itemCount(c.items) }} items
          </span>
        </header>

        <!-- Chips -->
        <div class="mt-4 flex flex-wrap gap-2">
          <span
            v-for="s in c.items ?? []"
            :key="s"
            class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/90"
          >
            {{ s }}
          </span>

          <!-- kalau kosong, kasih placeholder biar ga “kosong banget” -->
          <span
            v-if="(c.items?.length ?? 0) === 0"
            class="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-sm text-white/50"
          >
            (add items)
          </span>
        </div>
      </article>
    </div>
  </section>
</template>
