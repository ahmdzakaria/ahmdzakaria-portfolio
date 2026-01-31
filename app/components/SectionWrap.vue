<template>
  <section :id="id" class="scroll-mt-24">
    <div class="flex items-end justify-between gap-4">
      <div>
        <h2 class="text-xl font-semibold md:text-2xl">{{ title }}</h2>
        <p v-if="subtitle" class="mt-1 text-sm text-zinc-400">{{ subtitle }}</p>
      </div>
      <slot name="right" />
    </div>

    <div class="mt-5">
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
defineProps<{ id?: string; title: string; subtitle?: string }>();
</script>
