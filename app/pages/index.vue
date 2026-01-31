<template>
  <div id="top">
    <NavBar :name="p.name" :role="view.label" :github="p.links.github" />

    <main class="mx-auto max-w-6xl px-4 py-10 md:py-14 space-y-14">
      <!-- HERO -->
      <section class="grid gap-8 md:grid-cols-12 md:items-center">
        <div class="md:col-span-7">
          <p
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-zinc-200"
          >
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Open to: Software Engineer
          </p>
          <h1 class="mt-4 text-3xl font-bold leading-tight md:text-5xl">
            {{ p.name }} — {{ view.label }}
          </h1>

          <p class="mt-4 max-w-prose text-zinc-300 md:text-lg">
            {{ view.tagline }}
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
              href="#projects"
            >
              Featured Projects
            </a>
            <a
              class="rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition"
              :href="p.links.github"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile
            </a>
          </div>

          <div class="mt-6 grid gap-3 sm:grid-cols-3">
            <div
              v-for="h in view.highlights"
              :key="h.label"
              class="rounded-2xl border border-white/10 bg-white/5 p-4"
            >
              <div class="text-xs text-zinc-400">{{ h.label }}</div>
              <div class="mt-1 text-sm font-semibold text-white">
                {{ h.value }}
              </div>
            </div>
          </div>
        </div>

        <div class="md:col-span-5">
          <div class="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h2 class="text-sm font-semibold text-zinc-100">Live Demos</h2>
            <div class="mt-3 space-y-2 text-sm">
              <a
                class="block text-emerald-300 hover:text-emerald-200"
                href="https://tr-scroll-toggle-tes.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                • Scroll Toggle Landing Page
              </a>
              <a
                class="block text-emerald-300 hover:text-emerald-200"
                href="https://dashboard-pdf-report-generator.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                • PDF Report Generator Dashboard
              </a>
            </div>

            <div class="mt-5 grid gap-2">
              <div
                class="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200"
              >
                <div class="font-semibold text-white">Why me?</div>
                <p class="mt-1 text-zinc-300">
                  {{ view.whyMe }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PROJECTS -->
      <SectionWrap
        id="projects"
        title="Featured Projects"
        subtitle="Demo & repo siap dicek cepat"
      >
        <div class="grid gap-4 md:grid-cols-2">
          <ProjectCard v-for="pr in p.projects" :key="pr.title" v-bind="pr" />
        </div>
      </SectionWrap>

      <!-- SKILLS -->
      <SectionWrap id="skills" title="Skills" :subtitle="view.skillsSubtitle">
        <SkillGroup
          :frontend="view.skills.frontend"
          :backend="view.skills.backend"
          :aiml="view.skills.aiml"
        />
      </SectionWrap>

      <!-- ENGINEERING -->
      <SectionWrap
        id="engineering"
        title="Engineering Focus"
        subtitle="Hal yang biasanya dicari untuk role general software engineer"
      >
        <div class="grid gap-4 md:grid-cols-3">
          <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div class="text-sm font-semibold text-white">
              Problem → Solution
            </div>
            <p class="mt-2 text-sm text-zinc-300">
              Terbiasa mengubah kebutuhan produk menjadi solusi yang rapi:
              struktur komponen, validasi input, state management yang jelas,
              dan UX yang konsisten.
            </p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div class="text-sm font-semibold text-white">
              API & Data Thinking
            </div>
            <p class="mt-2 text-sm text-zinc-300">
              Nyambungin UI ke API dengan pattern yang aman (loading/error),
              plus kebiasaan mikir schema data, pagination, dan edge cases.
            </p>
          </div>
          <div class="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div class="text-sm font-semibold text-white">
              Quality & Delivery
            </div>
            <p class="mt-2 text-sm text-zinc-300">
              Fokus ke maintainability: naming rapi, reusable components, commit
              bertahap, README jelas, dan siap direview tim.
            </p>
          </div>
        </div>
      </SectionWrap>

      <!-- EXPERIENCE -->
      <SectionWrap
        id="experience"
        title="Experience Highlights"
        subtitle="Ringkasan yang biasanya ditanya saat interview"
      >
        <ExperienceList :items="p.experiences" />
      </SectionWrap>

      <!-- CONTACT -->
      <SectionWrap
        id="contact"
        title="Contact"
        subtitle="Silakan hubungi untuk diskusi & interview"
      >
        <ContactCTA
          :email="p.links.email"
          :github="p.links.github"
          :linkedin="p.links.linkedin"
        />
      </SectionWrap>

      <FooterBar :name="p.name" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import { portfolio as p } from "@/data/portfolio";
import NavBar from "@/components/NavBar.vue";
import SectionWrap from "@/components/SectionWrap.vue";
import ProjectCard from "@/components/ProjectCard.vue";
import SkillGroup from "@/components/SkillGroup.vue";
import ExperienceList from "@/components/ExperienceList.vue";
import ContactCTA from "@/components/ContactCTA.vue";
import FooterBar from "@/components/FooterBar.vue";

const view = computed(() => ({
  label: "Software Engineer",
  tagline:
    "Build clean UI with Nuxt, integrate APIs, and ship reliable features with solid engineering practices.",
  whyMe:
    "Saya fokus pada maintainability: struktur rapi, integrasi API yang aman (loading/error), validasi input, dan commit Git yang mudah direview tim.",
  skillsSubtitle: "Ringkas dan relevan untuk general software engineer",
  skills: p.skills,
  highlights: [
    { label: "Focus", value: "Product UI • API integration • Reliability" },
    { label: "Strength", value: "Clean code + docs + review-friendly Git" },
    { label: "Stack", value: "Nuxt/Vue • TypeScript • Python basics" },
  ],
}));
</script>
