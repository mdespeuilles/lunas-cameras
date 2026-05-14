import { defineConfig } from "vite";
import { resolve } from "path";

// Le build écrit directement dans custom_components/lunas_cameras/frontend/.
//
// Contrainte HA : chaque module JS (carte, panel) doit être UN fichier
// autonome, sans chunk partagé. Avec 2 entry points classiques, Rollup
// extrait Lit dans un chunk commun -> cassé.
// Solution : mode `lib` + on builde une seule entrée à la fois, choisie
// via la variable d'env TARGET. Les scripts npm enchaînent les deux.
const OUT_DIR = resolve(__dirname, "../custom_components/lunas_cameras/frontend");

type Target = "card" | "panel";
const TARGET = (process.env.TARGET as Target) || "card";

const ENTRIES: Record<Target, { entry: string; name: string }> = {
  card: {
    entry: resolve(__dirname, "src/card/smooth-camera-card.ts"),
    name: "smooth-camera-card",
  },
  panel: {
    entry: resolve(__dirname, "src/panel/frigate-panel.ts"),
    name: "frigate-panel",
  },
};

const selected = ENTRIES[TARGET];

export default defineConfig({
  resolve: {
    alias: {
      "@shared": resolve(__dirname, "src/shared"),
    },
  },
  build: {
    outDir: OUT_DIR,
    emptyOutDir: false, // les 2 bundles coexistent dans le même dossier
    target: "es2021",
    lib: {
      entry: selected.entry,
      formats: ["es"],
      fileName: () => `${selected.name}.js`,
    },
    rollupOptions: {
      external: [], // Lit & hls.js inlinés dans chaque bundle
      output: {
        inlineDynamicImports: true,
      },
    },
    minify: "esbuild",
    sourcemap: false,
  },
});
