<template>
  <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
    <ul class="space-y-3 text-sm text-zinc-200">
      <li v-for="(it, idx) in items" :key="idx" class="flex gap-3">
        <span class="mt-1.5 h-2 w-2 rounded-full bg-emerald-400/80"></span>
        <span>{{ it }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{ items: string[] }>();
</script>
