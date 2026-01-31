<template>
  <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
    <h3 class="text-lg font-semibold">Contact</h3>
    <p class="mt-2 text-sm text-zinc-300">
      Terbuka untuk diskusi project, interview, atau technical test.
    </p>

    <div class="mt-5 flex flex-wrap gap-3">
      <a class="btn-primary" :href="`mailto:${email}`">Email</a>
      <a class="btn-ghost" :href="github" target="_blank" rel="noreferrer"
        >GitHub</a
      >
      <a class="btn-ghost" :href="linkedin" target="_blank" rel="noreferrer"
        >LinkedIn</a
      >
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ email: string; github: string; linkedin: string }>();
</script>

<style scoped>
.btn-primary {
  @apply rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition;
}
.btn-ghost {
  @apply rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition;
}
</style>
