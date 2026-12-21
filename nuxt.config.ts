export default defineNuxtConfig({
  css: [
    "~/assets/css/common.css",
    "~/assets/css/dark.css",
    "~/assets/css/light.css",
  ],
  modules: ["@nuxtjs/color-mode", "@nuxtjs/i18n", "@nuxt/icon/module"],
  compatibilityDate: "2026-12-12",
  devtools: { enabled: true },
  i18n: {
    locales: [
      { code: "ja", language: "ja-JP", file: "ja.json", name: "日本語" },
      { code: "en", language: "en-US", file: "en.json", name: "English" },
    ],
    defaultLocale: "ja",
    strategy: "no_prefix",
  },
  icon: {
    clientBundle: {
      scan: true,
      icons: ["at-icons:sun", "at-icons:moon", "at-icons:palette"],
    },
  },
});
