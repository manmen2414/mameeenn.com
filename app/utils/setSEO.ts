export default () => {
  const { cdnURL, baseURL } = useRuntimeConfig().app;
  useSeoMeta({
    title: "まめーん / Mameeenn",
    description: `「まめーん」という名義で生きている高校生。
A high school student who goes by the name "Mameeenn".`,
    ogTitle: "まめーん / Mameeenn",
    ogDescription: `「まめーん」という名義で生きている高校生。
A high school student who goes by the name "Mameeenn".`,
    ogImage: `${cdnURL || baseURL}icon_rounded.png`,
    themeColor: "#d2e3e4",
  });
};
