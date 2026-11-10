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

          // Also copy the compiled entry bundle to ./app-bundle.js in root & dist
          // so GitHub Pages works even if set to serve from the root branch directly
          const assetsDir = path.resolve(distDir, "assets");
          if (fs.existsSync(assetsDir)) {
            const files = fs.readdirSync(assetsDir);
            const jsFile = files.find(
              (f) => f.startsWith("index-") && f.endsWith(".js")
            );
            if (jsFile) {
              const compiledJsPath = path.resolve(assetsDir, jsFile);
              const rootFallbackPath = path.resolve(__dirname, "app-bundle.js");
              const distFallbackPath = path.resolve(distDir, "app-bundle.js");
              fs.copyFileSync(compiledJsPath, rootFallbackPath);
              fs.copyFileSync(compiledJsPath, distFallbackPath);
            }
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
