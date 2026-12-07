import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getMeta, getSeoPaths } from "../src/data/seo.ts";

const ORIGIN = "https://bugbise.com";
const OG_IMAGE = `${ORIGIN}/bugbise-og.png`;
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(scriptDir, "..", "dist");
const template = await readFile(path.join(distDir, "index.html"), "utf8");

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

function setMeta(
  html: string,
  attribute: "name" | "property",
  key: string,
  value: string
) {
  const tag = `<meta ${attribute}="${key}" content="${escapeAttribute(value)}" />`;
  const pattern = new RegExp(
    `<meta(?=[^>]*\\b${attribute}="${key}")[^>]*\\/?>`,
    "is"
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing ${attribute}="${key}" metadata in index.html`);
  }
  return html.replace(pattern, tag);
}

function createPage(pathname: string) {
  const meta = getMeta(pathname);
  const canonical = `${ORIGIN}${pathname === "/" ? "/" : pathname}`;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeAttribute(meta.title)}</title>`
  );

  html = setMeta(html, "name", "description", meta.description);
  html = setMeta(
    html,
    "name",
    "robots",
    meta.robots || "index,follow,max-image-preview:large"
  );
  html = setMeta(html, "property", "og:title", meta.title);
  html = setMeta(html, "property", "og:description", meta.description);
  html = setMeta(html, "property", "og:type", meta.type || "website");
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "property", "og:image", OG_IMAGE);
  html = setMeta(html, "property", "og:image:secure_url", OG_IMAGE);
  html = setMeta(html, "name", "twitter:title", meta.title);
  html = setMeta(html, "name", "twitter:description", meta.description);
  html = setMeta(html, "name", "twitter:image", OG_IMAGE);

  const canonicalTag = `<link rel="canonical" href="${canonical}" />`;
  const canonicalPattern = /<link(?=[^>]*\brel="canonical")[^>]*\/?>/i;
  if (!canonicalPattern.test(html)) {
    throw new Error("Missing canonical link in index.html");
  }
  return html.replace(canonicalPattern, canonicalTag);
}

for (const pathname of getSeoPaths()) {
  const segments = pathname.split("/").filter(Boolean);
  const outputPath = path.join(distDir, ...segments, "index.html");
  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, createPage(pathname));
}

await copyFile(path.join(distDir, "llm.txt"), path.join(distDir, "llms.txt"));

console.log(`Generated SEO metadata for ${getSeoPaths().length} routes.`);
