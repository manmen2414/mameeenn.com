<script setup lang="ts">
const HEIGHT = 50;
const PADDING_LR = 20;
const PADDING_TB = 8;

const CONTENT_SIZE = HEIGHT - PADDING_TB * 2;
const CONTENT_SIZE_PX = CONTENT_SIZE + "px";
const PADDING_LR_PX = PADDING_LR + "px";
const PADDING_TB_PX = PADDING_TB + "px";

import type { Locale } from "#i18n";
const { locale, locales, setLocale } = useI18n();
const colorMode = useColorMode();
async function setLocaleFromSelect(locale: Locale) {
  await setLocale(locale);
  // location.reload();
}

const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});

const THEMES = ["system", "light", "dark"] as const;

function nextTheme() {
  // テーマがどんな値であろうと配列になかったら-1が返されるだけなので問題ない...
  const nowThemeIndex = THEMES.indexOf(colorMode.preference as any);
  if (nowThemeIndex === -1) return (colorMode.preference = "system");
  const nextTheme = THEMES.at((nowThemeIndex + 1) % THEMES.length);
  if (!nextTheme) return (colorMode.preference = "system");
  return (colorMode.preference = nextTheme);
}

const themeIcon = computed(() => {
  switch (colorMode.preference) {
    case "light":
      return "at-icons:sun";
    case "dark":
      return "at-icons:moon";
    default:
      return "at-icons:palette";
  }
});
</script>

<template>
  <header>
    <!-- ヘッダーの表示に必要なアイコン類、なぜかnuxt.config.tsに指定するとうまくビルドできない -->
    <p class="none">
      <Icon name="at-icons:sun" />
      <Icon name="at-icons:moon" />
      <Icon name="at-icons:palette" />
    </p>
    <NuxtLink to="/">まめーんのNew置き場</NuxtLink>
    <nav>
      <!-- <NuxtLink to="/about">About</NuxtLink> -->
    </nav>

    <div class="right">
      <button class="iconbtn" @click="nextTheme()">
        <Icon :name="themeIcon" :size="CONTENT_SIZE" />
      </button>
      <button
        class="iconbtn"
        v-for="locale in availableLocales"
        :key="locale.code"
        @click="setLocaleFromSelect(locale.code)"
      >
        <Icon name="bi:translate" :size="CONTENT_SIZE" />
      </button>

      <a href="https://github.com/manmen2414/mameeenn.com" target="_blank">
        <button class="iconbtn">
          <Icon name="uil:github" :size="CONTENT_SIZE" />
        </button>
      </a>
    </div>
  </header>
</template>

<style>
header {
  --LR-pad: v-bind(PADDING_LR_PX);
  --TB-pad: v-bind(PADDING_TB_PX);
  position: fixed;
  top: 0px;
  left: 0px;
  width: calc(100vw - var(--LR-pad) * 2);
  height: v-bind(CONTENT_SIZE_PX);
  padding: var(--TB-pad) var(--LR-pad);

  display: flex;
  gap: 10px;
  align-items: center;

  background-color: #d2e3e4;
  color: #050505;
  border-bottom: 1px solid #83b2b4;

  a {
    color: #050505;
  }

  .dark & {
    background-color: #000000;
    color: #d2e3e4;
    border-bottom: 1px solid #555;

    a {
      color: #d2e3e4;
    }
  }

  .right {
    position: absolute;
    right: var(--LR-pad);
    display: flex;
    gap: 10px;
  }
}

main {
  margin-top: 70px;
}
</style>
