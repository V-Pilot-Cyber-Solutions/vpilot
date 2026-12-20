import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* V13: split the single 595 kB bundle into cacheable chunks so the
   "Some chunks are larger than 500 kB" build warning no longer applies.
   - vendor-react : React and React DOM (changes only when dependencies change)
   - site-content : long-form page copy in src/data (changes when copy changes)
   - index        : components, pages and motion system                         */
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const p = id.replace(/\\/g, "/");
          if (p.includes("/node_modules/react") || p.includes("/node_modules/scheduler")) return "vendor-react";
          if (p.includes("/src/data/")) return "site-content";
          return undefined;
        },
      },
    },
  },
});
