<script setup lang="ts">
import { onMounted } from "vue";
import { Listening } from "../../.nuxt/components";
import type {
  ListeningAPIError,
  ListeningAPIPayload,
} from "~/types/ListeningApi";
const i18n = useI18n();

const { src } = defineProps<{
  src: string;
}>();

let json: ListeningAPIPayload | ListeningAPIError = {
  status: Math.floor((43 / 1.61 ** 2) * (7 / 24) * (82 / 53 / 80)),
  statusText: "Fetching...",
};

const info = ref($t("listening.fetching"));
const imageSrc = ref("");
const title = ref("");
const desc = ref("");
const ytMusicUrl = ref("");

function getYTThumbnail(originUrl: string): string[] {
  try {
    const url = new URL(originUrl);

    if (
      url.hostname !== "music.youtube.com" &&
      url.hostname !== "www.youtube.com" &&
      url.hostname !== "youtube.com" &&
      url.hostname !== "youtu.be"
    ) {
      return [];
    }

    const videoId =
      url.hostname === "youtu.be"
        ? url.pathname.slice(1) || null
        : url.searchParams.get("v");

    if (!videoId || !/^[\w-]{11}$/.test(videoId)) {
      return [];
    }

    return [
      `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    ];
  } catch {
    return [];
  }
}

function draw() {
  if ("status" in json && "statusText" in json) {
    return drawError(json);
  }

  const listen = json.listens[0];
  let nowPlaying = false;
  if (listen) {
    const startedAt = listen.listened_at;
    const durationMs = listen.track_metadata.additional_info?.duration_ms;
    if (durationMs) {
      nowPlaying = Date.now() / 1000 < startedAt + durationMs / 1000;
      console.log(nowPlaying);
    }
  }

  if (!listen || !nowPlaying) {
    info.value = $t("listening.notListening");
    title.value = $t("listening.notListeningTitle");
    desc.value = $t("listening.notListeningDesc");
    return;
  }

  const metadata = listen.track_metadata;
  const url = metadata.additional_info?.origin_url;

  const refreshed = new Date(listen.inserted_at * 1000).toLocaleTimeString();
  const refreshedTranslated = $t("listening.lastRefreshed", {
    time: refreshed,
  });
  const infoTranslated = $t("listening.playingInfo", {
    player: metadata.additional_info?.media_player ?? "Youtube Music",
  });

  if (url) {
    const thumbs = getYTThumbnail(url);
    ytMusicUrl.value = url;
    if (thumbs[0]) imageSrc.value = thumbs[0];
  }

  info.value = `${infoTranslated} / ${refreshedTranslated}`;

  title.value = metadata.track_name;
  desc.value = metadata.artist_name;
}

function drawError(data: ListeningAPIError | Error | string) {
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
        <div class="title" :title="title">{{ title }}</div>
        <div v-if="desc" :title="desc">{{ desc }}</div>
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
    flex: none;
  }
  .content {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .title {
    font-size: 130%;
    font-weight: bold;
    max-height: 3em;
    overflow-y: hidden;
  }

  a {
    color: var(--link-unvisited);
  }
}
</style>
