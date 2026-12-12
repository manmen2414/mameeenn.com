<script setup lang="ts">
import { onMounted } from "vue";

const { width, height, type, lang } = defineProps<{
  width?: number;
  height?: number;
  type?: "ns" | "ds" | "n" | "d";
  lang?: "ja" | "en";
}>();

const bannerHTML = ref("");
onMounted(async () => {
  await loadBannerScript();

  // 外部スクリプトの仕様に合わせて呼び出す
  if (window.GenMameeennHTML) {
    const result = window.GenMameeennHTML(width, height, type, lang);
    bannerHTML.value = result;
  }
});

function loadBannerScript() {
  const src = "https://mameeenn.com/banner/lib.js";

  // ページ内で複数回呼んでも、読み込みを重複させない
  const existing = document.querySelector<HTMLScriptElement>(
    `script[src="${src}"]`,
  );

  if (existing?.dataset.loaded === "true") {
    return Promise.resolve();
  }

  if (existing) {
    return new Promise<void>((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Script load failed")),
        { once: true },
      );
    });
  }

  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error("Script load failed"));
    document.head.appendChild(script);
  });
}
</script>

<template>
  <div id="banner-mameeenn" v-html="bannerHTML"></div>
</template>
