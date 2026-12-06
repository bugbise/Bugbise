import { defineConfig } from "vitest/config";
import path from "path";

const backendRoot = path.resolve(import.meta.dirname);
const repoRoot = path.resolve(backendRoot, "..");

export default defineConfig({
  root: backendRoot,
  resolve: {
    alias: {
      "@shared": path.resolve(repoRoot, "shared"),
    },
  },
  test: {
    environment: "node",
    include: ["server/**/*.test.ts", "server/**/*.spec.ts"],
  },
});
