import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, "src/hotosm-share-dialog.ts"),
      formats: ["es"],
      fileName: () => "hotosm-share-dialog.js",
    },
    rollupOptions: {
      // lit is bundled in. Web Awesome stays external: the tool resolves it
      // (its bundler, or an import map for CDN usage).
      external: [/^@awesome\.me\/webawesome($|\/)/],
    },
  },
});
