import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

const PROJECT_ROOT = import.meta.dirname;
const REPO_ROOT = path.resolve(PROJECT_ROOT, "..");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(PROJECT_ROOT, "src"),
      "@shared": path.resolve(REPO_ROOT, "shared"),
      "@backend": path.resolve(REPO_ROOT, "backend", "server"),
    },
  },
  envDir: REPO_ROOT,
  root: PROJECT_ROOT,
  publicDir: path.resolve(PROJECT_ROOT, "public"),
  build: {
    outDir: path.resolve(PROJECT_ROOT, "dist"),
    emptyOutDir: true,
  },
  server: {
    host: true,
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
      "/storage": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
    fs: {
      strict: true,
      allow: [PROJECT_ROOT, REPO_ROOT],
      deny: ["**/.*"],
    },
  },
});
