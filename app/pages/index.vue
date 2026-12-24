<script setup lang="ts">
setSEO();
</script>

<template>
  <div>
    <h1>{{ $t("index.introduce") }}</h1>
    <div class="preline">{{ $t("index.introduceDesc") }}</div>

    <div style="margin-bottom: 20px"></div>
    <Listening src="https://listening.mameeenn.com/"></Listening>

    <h2>{{ $t("index.programming") }}</h2>
    <img src="https://skillicons.dev/icons?i=js,ts,lua,html,css" /><br />
    <a class="skillicons-url" href="https://skillicons.dev" target="_blank"
      >Icons from Skill Icons</a
    >
    <div class="preline">{{ $t("index.programmingDesc") }}</div>

    <h2>{{ $t("index.hobbys") }}</h2>
    <div class="preline">{{ $t("index.hobbysDesc") }}</div>
    <img src="https://mameeenn.com/assets/laputa-img.webp" width="600" />

    <h2>{{ $t("index.links") }}</h2>
    <div>{{ $t("index.linksDesc") }}</div>
    <div class="banners">
      <a href="https://max7.work/" target="_blank"
        ><img
          src="https://max7.work/banner.png"
          height="90"
          alt="まっくすのホームページ"
      /></a>
      <a href="https://lupusrain.work/" target="_blank"
        ><img
          src="https://lupusrain.work/assets/images/LupusRainWorks_Banner.png"
          height="90"
          alt="Lupusrain / 夜雨灰音"
      /></a>
    </div>
    <div>
      <span>{{ $t("index.myBanner") }}</span
      ><a
        href="https://github.com/manmen2414/manmen2414.github.io/tree/main/banner"
        target="_blank"
        >{{ $t("index.myBannerRef") }}</a
      >
    </div>

    <MameeennBanner />

    <h2>{{ $t("index.favoriteMusic") }}</h2>
    <div>
      <span>{{ $t("index.favoriteMusicDesc") }}</span>
      <a target="_blank" href="https://aerimusic.app/">aerimusic.app</a>
    </div>
    <ul>
      <li>
        <a
          href="https://youtube.com/playlist?list=PLIU00uMfnK0NMBJ4f7ZKs6gr31W3GGT1g"
          >{{ $t("index.faviriteMusicPlaylist") }}</a
        >
      </li>
      <li>
        <a href="https://listenbrainz.org/user/Mameeenn/">{{
          $t("index.ListenBrainzName")
        }}</a>
      </li>
      <li>
        <a href="https://www.last.fm/user/Mameeenn">{{
          $t("index.lastfmName")
        }}</a>
      </li>
    </ul>
  </div>
</template>

<style lang="css" scoped>
.skillicons-url {
  font-size: 80%;
}
</style>
