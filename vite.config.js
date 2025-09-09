import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      manifest: {
        name: "Beast Burger",
        short_name: "BB",
        description: "Where Every Bite Tells a Story",
        theme_color: "#ffffff",
        icons: [
          {
            src: "icons/Beast Burger-48x48.png",
            sizes: "48x48",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-72x72.png",
            sizes: "72x72",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-128x128.png",
            sizes: "128x128",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-152x152.png",
            sizes: "152x152",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-256x256.png",
            sizes: "256x256",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-384x384.png",
            sizes: "384x384",
            type: "image/png",
          },
          {
            src: "icons/Beast Burger-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
        start_url: ".",
        display: "standalone",
        background_color: "powderblue",
        orientation: "portrait",

      },
      registerType: "autoUpdate",

    }),
  ],
});
