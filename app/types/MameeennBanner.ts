export {};

declare global {
  interface Window {
    GenMameeennHTML?: (
      width?: number,
      height?: number,
      mode?: "ns" | "ds" | "n" | "d",
      lang?: "ja" | "en",
    ) => string;
  }
}
