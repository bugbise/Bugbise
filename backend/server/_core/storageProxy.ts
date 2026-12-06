import type { Express } from "express";
import fs from "node:fs/promises";
import { resolveLocalStoragePath } from "../storage";

export function registerStorageProxy(app: Express) {
  app.get("/storage/*", async (req, res) => {
    const key = (req.params as Record<string, string>)[0];
    if (!key) {
      res.status(400).send("Missing storage key");
      return;
    }

    try {
      const localPath = resolveLocalStoragePath(key.replace(/^\/+/, ""));
      await fs.access(localPath);
      res.sendFile(localPath);
      return;
    } catch {
      res.status(404).send("Storage object not found");
    }
  });
}
