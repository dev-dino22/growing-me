import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "identity/favicon.ico",
        "identity/apple-touch-favicon.png",
      ],
      manifest: {
        name: "나 키우기",
        short_name: "나키우기",
        description: "나를 성장시키는 일정 관리 앱",
        theme_color: "#ffffff",
        start_url: "/",
        icons: [
          {
            src: "/identity/favicon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/identity/favicon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      devOptions: {
        enabled: true,
      },
    }),
  ],
});
