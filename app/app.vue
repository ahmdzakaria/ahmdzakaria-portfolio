<template>
  <div class="min-h-screen bg-zinc-950 text-zinc-50">
    <div class="pointer-events-none fixed inset-0 -z-10">
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,.15),transparent_50%)]"
      />
      <div
        class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,.12),transparent_55%)]"
      />
      <div
        class="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:48px_48px]"
      />
    </div>

    <NuxtPage />
  </div>
</template>
