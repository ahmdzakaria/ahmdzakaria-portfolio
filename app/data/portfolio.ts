export const portfolio = {
  name: "Ahmad Zakaria",
  role: "Software Engineer",
  tagline:
    "Membangun UI yang rapi, responsif, dan mudah dipelihara, integrasi API, dan workflow Git yang rapi.",

  highlights: [
    {
      label: "Focus",
      value: "Vue 3 • Nuxt • Tailwind • React Js • React Native • NextJs",
    },
    { label: "API", value: "Form → API → PDF + History" },
    { label: "Workflow", value: "Clean Git + README siap review" },
  ],

  links: {
    github: "https://github.com/ahmdzakaria",
    linkedin: "https://www.linkedin.com/in/your-linkedin", // TODO: ganti
    email: "azakaria921@gmail.com", // TODO: ganti
  },

  skills: {
    frontend: [
      "JavaScript",
      "TypeScript",
      "Vue 3",
      "Nuxt 3/4",
      "Tailwind CSS",
      "Responsive UI",
      "Component-based",
    ],
    backend: [
      "REST API",
      "Auth (JWT)",
      "PostgreSQL (basic)",
      "Docker (basic)",
      "Testing (basic)",
    ],
    aiml: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Data Preprocessing",
      "Model Evaluation",
    ],
  },

  projects: [
    {
      title: "Scroll Toggle Landing Page",
      desc: "Landing page dengan interaksi scroll yang halus dan layout responsif.",
      badge: "Vue / Nuxt",
      image: "/previews/scroll-toggle.svg",
      bullets: [
        "Interaksi scroll toggle untuk pengalaman UI yang smooth",
        "Layout responsif untuk mobile–desktop",
        "Struktur komponen rapi dan mudah dirawat",
      ],
      tech: ["Nuxt", "Vue", "Tailwind/CSS"],
      demoUrl: "https://tr-scroll-toggle-tes.vercel.app/",
      repoUrl: "https://github.com/ahmdzakaria/tr-scroll-toggle-tes",
    },
    {
      title: "Dashboard PDF Report Generator",
      desc: "Dashboard untuk input laporan, generate PDF via API, dan history.",
      badge: "Nuxt + API",
      image: "/previews/pdf-dashboard.svg",
      bullets: [
        "Form input + validasi + nominal format Rupiah",
        "Generate PDF via API + feedback sukses/error",
        "History table + persist localStorage",
      ],
      tech: ["Nuxt", "Tailwind", "API", "PDF"],
      demoUrl: "https://dashboard-pdf-report-generator.vercel.app/",
      repoUrl: "https://github.com/ahmdzakaria/dashboard-pdf-report-generator",
    },
    {
      title: "Pokédex Demo ",
      desc: "Latihan list–detail, search, dan loading/error di mobile.",
      badge: "React Native",
      image: "/previews/pokedex.svg",
      bullets: [
        "List–detail dari public API",
        "Search + loading/error handling",
        "Struktur screen dan state jelas",
      ],
      tech: ["React Native", "TypeScript/JS", "REST API"],
    },
  ],

  experiences: [
    "Mengembangkan dan memelihara fitur aplikasi mobile (React Native), enhancement dan bug fix sesuai prioritas sprint.",
    "Mengintegrasikan REST API serta memperkuat validasi input dan error handling untuk memperbaiki alur pengguna utama.",
    "Membuat demo Pokédex untuk melatih pola list–detail, pencarian, serta pengelolaan loading/error.",
    "Pada Vue.js: mengerjakan scroll-toggle landing page dengan fokus interaksi UI berbasis scroll dan layout responsif.",
  ],
};
