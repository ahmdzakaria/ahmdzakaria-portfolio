<template>
  <article
    class="group rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10 hover:-translate-y-0.5"
  >
    <div
      v-if="image"
      class="mb-4 overflow-hidden rounded-xl border border-white/10 bg-white/5"
    >
      <img
        :src="image"
        :alt="`${title} preview`"
        class="h-40 w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        loading="lazy"
      />
    </div>

    <div class="flex items-start justify-between gap-4">
      <div>
        <h3 class="text-lg font-semibold leading-snug">{{ title }}</h3>
        <p class="mt-1 text-sm text-zinc-300">{{ desc }}</p>
      </div>
      <span
        class="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
      >
        {{ badge }}
      </span>
    </div>

    <ul class="mt-4 space-y-2 text-sm text-zinc-200">
      <li v-for="(b, i) in bullets" :key="i" class="flex gap-2">
        <span class="mt-[6px] h-2 w-2 rounded-full bg-emerald-400/80"></span>
        <span>{{ b }}</span>
      </li>
    </ul>

    <div class="mt-4 flex flex-wrap gap-2">
      <span
        v-for="(t, i) in tech"
        :key="i"
        class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-200"
      >
        {{ t }}
      </span>
    </div>

    <div class="mt-5 flex flex-wrap gap-3">
      <a
        v-if="demoUrl"
        class="btn-primary"
        :href="demoUrl"
        target="_blank"
        rel="noreferrer"
        >Live Demo</a
      >
      <a
        v-if="repoUrl"
        class="btn-ghost"
        :href="repoUrl"
        target="_blank"
        rel="noreferrer"
        >GitHub</a
      >
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  title: string;
  desc: string;
  badge: string;
  bullets: string[];
  tech: string[];
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
}>();
</script>

<style scoped>
.btn-primary {
  @apply rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition;
}
.btn-ghost {
  @apply rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10 transition;
}
</style>
