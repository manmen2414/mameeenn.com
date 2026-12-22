<script setup lang="ts">
const { cdnURL, baseURL } = useRuntimeConfig().app;

useHead({
  link: [
    {
      rel: "icon",
      type: "image/x-icon",
      href: `${cdnURL || baseURL}favicon.ico`,
    },
  ],
});
</script>

<template>
  <SiteHeader />
  <main>
    <NuxtPage />
  </main>
</template>
