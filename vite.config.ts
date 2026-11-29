import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// base "./" : fonctionne sur GitHub Pages quel que soit le nom du dépôt.
export default defineConfig({
  base: "./",
  plugins: [
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "FitTrack", short_name: "FitTrack", lang: "fr",
        display: "standalone", start_url: ".", scope: ".",
        background_color: "#0b0b0f", theme_color: "#0b0b0f",
        icons: [] // Icônes ajoutées en Phase 2 (PNG 192/512 à générer)
      },
      workbox: { globPatterns: ["**/*.{js,css,html,json,svg,png,webp}"] }
    })
  ]
});
