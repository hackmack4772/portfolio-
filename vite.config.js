import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep framework code cacheable when projects or personal details change.
        manualChunks(id) {
          if (/\/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(id)) {
            return "framework";
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    host: true,
    allowedHosts: [
      "yj6dn4-5173.csb.app",
      "https://hackmack.vercel.app",
      "scpxky-5173.csb.app",
      "yj6dn4-5174.csb.app",
      "qgrmyl-5173.csb.app",
    ],
  },
});
