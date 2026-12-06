// Files are stored locally and served through the storage proxy.

import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const LOCAL_STORAGE_DIR = path.resolve(
  import.meta.dirname,
  "../.local-storage"
);

function normalizeKey(relKey: string): string {
  return relKey.replace(/^\/+/, "");
}

function resolveLocalStoragePath(key: string): string {
  const safePath = path.resolve(LOCAL_STORAGE_DIR, key);
  if (
    safePath !== LOCAL_STORAGE_DIR &&
    !safePath.startsWith(LOCAL_STORAGE_DIR + path.sep)
  ) {
    throw new Error("Invalid storage key");
  }
  return safePath;
}

function appendHashSuffix(relKey: string): string {
  const hash = randomUUID().replace(/-/g, "").slice(0, 8);
  const lastDot = relKey.lastIndexOf(".");
  if (lastDot === -1) return `${relKey}_${hash}`;
  return `${relKey.slice(0, lastDot)}_${hash}${relKey.slice(lastDot)}`;
}

export async function storagePut(
  relKey: string,
  data: Buffer | Uint8Array | string
): Promise<{ key: string; url: string }> {
  const key = appendHashSuffix(normalizeKey(relKey));
  const filePath = resolveLocalStoragePath(key);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, data);
  return { key, url: `/storage/${key}` };
}

export async function storageGet(
  relKey: string
): Promise<{ key: string; url: string }> {
  const key = normalizeKey(relKey);
  return { key, url: `/storage/${key}` };
}

export async function storageGetSignedUrl(relKey: string): Promise<string> {
  const key = normalizeKey(relKey);
  return `/storage/${key}`;
}

export { LOCAL_STORAGE_DIR, resolveLocalStoragePath };
