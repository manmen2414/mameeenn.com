# mameeenn.com

Nuxt 4 project configured for static hosting on GitHub Pages.

## Local development

Requires Node.js 24 or later.

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

Generate a static site locally with `npm run generate`. The generated files are written to `.output/public`.

## GitHub Pages

Push to the `main` branch to build and deploy with GitHub Actions. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow handles the repository subpath automatically.
