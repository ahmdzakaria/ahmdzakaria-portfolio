<template>
  <header
    class="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
      <a href="#top" class="group flex items-center gap-2">
        <span
          class="grid h-9 w-9 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10"
        >
          <span class="text-sm font-bold text-emerald-300">AZ</span>
        </span>
        <div class="leading-tight">
          <div class="text-sm font-semibold">{{ name }}</div>
          <div class="text-xs text-zinc-400">{{ role }}</div>
        </div>
      </a>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-5 text-sm md:flex">
        <a class="link" href="#projects">Projects</a>
        <a class="link" href="#skills">Skills</a>
        <a class="link" href="#experience">Experience</a>
        <a class="link" href="#contact">Contact</a>
      </nav>

      <!-- Right actions -->
      <div class="flex items-center gap-2">
        <a
          class="hidden rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition md:inline-flex"
          :href="github"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 transition md:hidden"
          :href="github"
          target="_blank"
          rel="noreferrer"
          aria-label="Open GitHub"
        >
          <span class="text-xs font-bold tracking-wide text-emerald-200">GH</span>
        </a>

        <button
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white hover:bg-white/10 transition md:hidden"
          type="button"
          @click="isOpen = !isOpen"
          :aria-expanded="isOpen"
          aria-label="Toggle menu"
        >
          <svg v-if="!isOpen" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile dropdown -->
    <div v-if="isOpen" class="md:hidden">
      <div class="mx-auto max-w-6xl px-4 pb-4">
        <div class="rounded-2xl border border-white/10 bg-zinc-950/60 p-3 backdrop-blur">
          <nav class="grid gap-1 text-sm">
            <a class="m-link" href="#projects" @click="close">Projects</a>
            <a class="m-link" href="#skills" @click="close">Skills</a>
            <a class="m-link" href="#experience" @click="close">Experience</a>
            <a class="m-link" href="#contact" @click="close">Contact</a>
          </nav>
          <a
            class="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
            :href="github"
            target="_blank"
            rel="noreferrer"
          >
            Open GitHub
          </a>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{ name: string; role: string; github: string }>();

const isOpen = ref(false);

function close() {
  isOpen.value = false;
}
</script>

<style scoped>
.link {
  @apply text-zinc-200 hover:text-white transition;
}
.m-link {
  @apply rounded-xl px-3 py-2 text-zinc-200 hover:text-white hover:bg-white/5 transition;
}
</style>
