<script setup lang="ts">
import { onMounted } from "vue";
import type { ListeningData } from "../types/ListeningApi";
const i18n = useI18n();

const { src } = defineProps<{
  src: string;
}>();

let json: ListeningData = {
  status: 724,
  statusText: "Failed to fetch listening api",
} as ListeningData;

const info = ref($t("listening.fetching"));
const imageSrc = ref("");
const title = ref("");
const desc = ref("");
const ytMusicUrl = ref("");

function draw() {
  if (!("playing" in json)) {
    return drawError(json);
  }

  if (!json.playing) {
    info.value = $t("listening.notListening");
    title.value = $t("listening.notListeningTitle");
    desc.value = $t("listening.notListeningDesc");
    return;
  }

  if (json.player)
    info.value = $t("listening.playingInfo", { player: json.player });
  else info.value = $t("listening.playingInfoGeneric");

  title.value = json.title;
  desc.value = json.artist;
  if (json.imageUrls && json.imageUrls[0]) {
    imageSrc.value = json.imageUrls[0];
  }
  if (json.url) {
    ytMusicUrl.value = json.url;
  }
}

function drawError(
  data: { status: number; statusText: string } | Error | string,
) {
  data = data instanceof Error ? data.message : data;
  if (typeof data === "object") data = `${data.status}: ${data.statusText}`;
  title.value = $t("general.errorHappened");
  desc.value = data;
}

watch(i18n.locale, () => {
  draw();
});

onMounted(async () => {
  const res = await fetch(src).catch((ex) => ({ err: ex }));
  try {
    if ("err" in res) return drawError(res.err);
    if (!res.ok) throw new Error(`C${res.status}: ${res.statusText}`);
    json = await res.json();
    draw();
  } catch (ex) {
    console.error(ex);
    if (ex instanceof Error) drawError(ex);
  }
});
</script>

<template>
  <div class="listing-card">
    <div class="info">{{ info }}</div>
    <div class="content">
      <img :src="imageSrc" />
      <div v-if="title">
        <div class="title">{{ title }}</div>
        <div v-if="desc">{{ desc }}</div>
        <a v-if="ytMusicUrl" :href="ytMusicUrl" target="_blank"
          >Youtube Music</a
        >
      </div>
    </div>
  </div>
</template>

<style>
.listing-card {
  padding: 10px 10px;
  border-radius: 25px;
  width: fit-content;
  min-width: 400px;
  min-height: 131px;
  html.light & {
    background-color: #d2e3e4;

    img {
      background-color: #ccc;
    }
  }
  html.dark & {
    background-color: #222;
    img {
      background-color: #444;
    }
  }

  .info {
    font-size: 90%;
    margin-left: 5px;
    margin-bottom: 3px;
  }
  img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    overflow: hidden;
    border-radius: 15px;
  }
  .content {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .title {
    font-size: 130%;
    font-weight: bold;
  }

  a {
    color: var(--link-unvisited);
  }
}
</style>
