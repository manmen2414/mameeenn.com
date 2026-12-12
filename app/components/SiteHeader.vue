<script setup lang="ts">
import type { Locale } from "#i18n";
const { locale, locales, setLocale } = useI18n();
async function setLocaleFromSelect(locale: Locale) {
  await setLocale(locale);
  // location.reload();
}

const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});
</script>

<template>
  <header>
    <NuxtLink to="/">まめーんのNew置き場</NuxtLink>
    <nav>
      <!-- <NuxtLink to="/about">About</NuxtLink> -->
    </nav>

    <select class="theme-selector" v-model="$colorMode.preference">
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>

    <button
      v-for="locale in availableLocales"
      :key="locale.code"
      @click="setLocaleFromSelect(locale.code)"
    >
      {{ locale.name }}
    </button>
  </header>
</template>

<style>
header {
  top: 0px;
  left: 0px;
  position: fixed;
  width: 100vw;

  display: flex;
  padding: 10px 20px;
  gap: 10px;
}

header {
  background-color: #d2e3e4;
  color: #050505;
}
.dark header {
  background-color: #111111;
  color: #d2e3e4;
}
a {
  color: inherit;
}

main {
  margin-top: 60px;
}
</style>
