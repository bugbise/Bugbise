import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

const PROJECT_ROOT = import.meta.dirname;
const REPO_ROOT = path.resolve(PROJECT_ROOT, "..");

const DEFERRED_CHUNKS = [
  "Admin",
  "PublicPages",
  "NotFound",
  "TrpcProvider",
  "vendor-trpc",
  "vendor-ui",
  "sonner",
];

function nonBlockingStylesheetPlugin(): Plugin {
  return {
    name: "non-blocking-stylesheet",
    apply: "build",
    enforce: "post",
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet"([^>]*href="(\/assets\/[^"]+\.css)"[^>]*)>/gi,
        (_match, attrs, href) =>
          `<link rel="preload" as="style" crossorigin href="${href}" />\n    <link rel="stylesheet"${attrs} media="print" onload="this.media='all'" />\n    <noscript><link rel="stylesheet"${attrs} /></noscript>`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), nonBlockingStylesheetPlugin()],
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
    cssCodeSplit: true,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(dep => !DEFERRED_CHUNKS.some(chunk => dep.includes(chunk))),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          if (
            id.includes("react-dom") ||
            id.includes("node_modules/react/") ||
            id.includes("scheduler")
          ) {
            return "vendor-react";
          }
          if (
            id.includes("@trpc") ||
            id.includes("@tanstack") ||
            id.includes("superjson")
          ) {
            return "vendor-trpc";
          }
          if (
            id.includes("sonner") ||
            id.includes("next-themes") ||
            id.includes("@radix-ui")
          ) {
            return "vendor-ui";
          }
        },
      },
    },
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
