import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { publicRoutes } from "./src/route-manifest";
import { staticRoutePages } from "./scripts/static-route-pages";

export default defineConfig({
  base: "/",

  plugins: [tailwindcss(), staticRoutePages(Object.values(publicRoutes))],

  server: {
    port: 3000,
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "motion-vendor": ["framer-motion"],
          "icons-vendor": ["lucide-react"],
        },
      },
    },
  },
});
