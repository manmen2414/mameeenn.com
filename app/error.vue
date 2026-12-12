<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{
  error: NuxtError;
}>();

const handleBackHome = () => clearError({ redirect: "/" });
</script>

<template>
  <SiteHeader />
  <main>
    <div v-if="error.status === 404">
      <h1>{{ $t("notFound.title") }}</h1>
      <p>{{ $t("notFound.desc") }}</p>
    </div>
    <div v-else>
      <h1>エラーが発生しました（{{ error.status ?? "不明" }}）</h1>
    </div>

    <button type="button" @click="handleBackHome">
      {{ $t("notFound.returnTop") }}
    </button>
  </main>
</template>
