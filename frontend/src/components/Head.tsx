import { useEffect } from "react";
import { useLocation } from "wouter";
import { getMeta, SITE_NAME } from "@/data/seo";

const ORIGIN = "https://bugbise.com";
const OG_IMAGE = `${ORIGIN}/bugbise-og.png`;

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let node = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, key);
    document.head.appendChild(node);
  }
  node.content = content;
}

export default function Head() {
  const [location] = useLocation();

  useEffect(() => {
    const path = location.split("?")[0].replace(/\/+$/, "") || "/";
    const meta = getMeta(path);
    const canonical = `${ORIGIN}${path}`;
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta(
      "name",
      "robots",
      meta.robots || "index,follow,max-image-preview:large"
    );
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:type", meta.type || "website");
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:locale", "en_US");
    setMeta("property", "og:image", OG_IMAGE);
    setMeta("property", "og:image:secure_url", OG_IMAGE);
    setMeta("property", "og:image:alt", "BUGBISE — Ideas Beyond Tomorrow");
    setMeta("property", "og:image:type", "image/png");
    setMeta("property", "og:image:width", "1200");
    setMeta("property", "og:image:height", "630");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", OG_IMAGE);
    setMeta("name", "twitter:image:alt", "BUGBISE — Ideas Beyond Tomorrow");

    let link = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [location]);

  return null;
}
