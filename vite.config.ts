import fs from "fs";
import path from "path";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    base: "./",
    server: {
      port: 3000,
      host: "0.0.0.0",
    },
    build: {
      rollupOptions: {
        output: {
          entryFileNames: "app-bundle.js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: (assetInfo) => {
            const name = assetInfo.name || "";
            if (/\.(png|jpe?g|webp|svg|gif)$/i.test(name)) {
              return "src/assets/images/[name][extname]";
            }
            return "assets/[name]-[hash][extname]";
          },
        },
      },
    },
    plugins: [
      react(),
      {
        name: "github-pages-bundle-sync",
        closeBundle() {
          const distDir = path.resolve(__dirname, "dist");
          const indexPath = path.resolve(distDir, "index.html");
          const notFoundPath = path.resolve(distDir, "404.html");
          const noJekyllPath = path.resolve(distDir, ".nojekyll");

          if (fs.existsSync(indexPath)) {
            fs.copyFileSync(indexPath, notFoundPath);
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(noJekyllPath, "");
          }

          // Keep root ./app-bundle.js synced with dist/app-bundle.js so
          // both dist/ deployment and root-branch GitHub Pages resolve
          // ./src/assets/images/* identically with zero broken photos.
          const distBundlePath = path.resolve(distDir, "app-bundle.js");
          const rootFallbackPath = path.resolve(__dirname, "app-bundle.js");
          if (fs.existsSync(distBundlePath)) {
            fs.copyFileSync(distBundlePath, rootFallbackPath);
          }
        },
      },
    ],
    define: {
      "process.env.API_KEY": JSON.stringify(env.GEMINI_API_KEY),
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
  };
});
