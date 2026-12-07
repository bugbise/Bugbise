type ResponsiveImageProps = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  mobileSizes?: string;
  desktopSizes?: string;
  priority?: boolean;
};

function buildUnsplashVariant(
  rawUrl: string,
  width: number,
  quality: number
): string {
  const url = new URL(rawUrl);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("fm", "webp");
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality));
  return url.toString();
}

/**
 * Renders responsive WebP variants with mobile-first compression via media queries while keeping desktop resolution crisp.
 */
export function ResponsiveImage({
  src,
  alt,
  className,
  width,
  height,
  mobileSizes = "(max-width: 767px) 92vw, 100vw",
  desktopSizes = "(min-width: 768px) 50vw, 100vw",
  priority = false,
}: ResponsiveImageProps) {
  const imgProps = {
    src,
    alt,
    width,
    height,
    className,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    decoding: "async" as const,
    fetchPriority: priority ? ("high" as const) : ("low" as const),
  };

  if (!src.includes("images.unsplash.com")) {
    return <img {...imgProps} />;
  }

  return (
    <picture className="contents">
      <source
        media="(max-width: 767px)"
        type="image/webp"
        srcSet={`${buildUnsplashVariant(src, 480, 68)} 480w, ${buildUnsplashVariant(src, 720, 68)} 720w`}
        sizes={mobileSizes}
      />
      <source
        media="(min-width: 768px)"
        type="image/webp"
        srcSet={`${buildUnsplashVariant(src, 800, 80)} 800w, ${buildUnsplashVariant(src, 1200, 82)} 1200w`}
        sizes={desktopSizes}
      />
      <img {...imgProps} />
    </picture>
  );
}
