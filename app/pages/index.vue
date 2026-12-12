<template>
  <main>
    <h1>Nuxt is ready.</h1>
    <p>ここからサイトを作っていきましょう。</p>
  </main>
</template>

<style>
:root {
  color-scheme: light dark;
  font-family: system-ui, sans-serif;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #111827;
  color: #f9fafb;
}

main {
  padding: 2rem;
  text-align: center;
}

h1 {
  margin-bottom: 0.5rem;
  font-size: clamp(2rem, 6vw, 4rem);
}

p {
  color: #cbd5e1;
}
</style>
