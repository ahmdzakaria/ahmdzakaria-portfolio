<template>
  <footer class="py-10 text-center text-xs text-zinc-400">
    © {{ year }} {{ name }} — Built with Nuxt + Tailwind
  </footer>
</template>

<script setup lang="ts">
defineProps<{ name: string }>();
const year = new Date().getFullYear();
</script>
