import express, { type Express } from "express";
import fs from "fs";
import path from "path";

export function serveStatic(app: Express) {
  const candidates = [
    path.resolve(import.meta.dirname, "../../frontend/dist"),
    path.resolve(import.meta.dirname, "../../../frontend/dist"),
  ];
  const distPath = candidates.find(p => fs.existsSync(p)) ?? candidates[0];

  if (!fs.existsSync(distPath)) {
    console.warn(
      `Could not find the frontend build directory: ${distPath}. Run "npm run build" first.`
    );
    return;
  }

  app.use(express.static(distPath));

  // fall through to index.html if the file doesn't exist
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
