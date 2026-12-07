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

  // Serve the AI context manifest cleanly at both /llm.txt and /llms.txt.
  app.get(["/llm.txt", "/llms.txt"], (_req, res, next) => {
    const llmPath = path.resolve(distPath, "llm.txt");
    if (!fs.existsSync(llmPath)) return next();
    res.type("text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    return res.sendFile(llmPath);
  });

  app.use(
    express.static(distPath, {
      setHeaders(res, filePath) {
        if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        } else if (/\.(webp|png|jpe?g|svg|ico|woff2?)$/i.test(filePath)) {
          res.setHeader("Cache-Control", "public, max-age=604800");
        }
      },
    })
  );

  // fall through to index.html if the file doesn't exist
  app.use("*", (_req, res) => {
    res.sendFile(path.resolve(distPath, "index.html"));
  });
}
