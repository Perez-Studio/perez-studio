import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), reactRouter()],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    // The CSP allows files from our own origin only, so nothing may be inlined as a data: URL.
    assetsInlineLimit: 0,
  },
});
