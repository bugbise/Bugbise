import { useTheme } from "@/contexts/ThemeContext";

const BRAND_ASSETS = {
  horizontal: {
    dark: {
      mobileWebp: "/bugbise-nav-dark-mobile.webp",
      desktopWebp: "/bugbise-nav-dark.webp",
      fallback: "/bugbise-nav-dark.png",
    },
    light: {
      mobileWebp: "/bugbise-nav-light-mobile.webp",
      desktopWebp: "/bugbise-nav-light.webp",
      fallback: "/bugbise-nav-light.png",
    },
    width: 180,
    height: 44,
    className: "h-10 w-auto object-contain object-left md:h-11",
    priority: true,
  },
  stacked: {
    dark: {
      mobileWebp: "/bugbise-logo-dark-mobile.webp",
      desktopWebp: "/bugbise-logo-dark.webp",
      fallback: "/bugbise-logo-dark.png",
    },
    light: {
      mobileWebp: "/bugbise-logo-light-mobile.webp",
      desktopWebp: "/bugbise-logo-light.webp",
      fallback: "/bugbise-logo-light.png",
    },
    width: 78,
    height: 64,
    className: "h-14 w-auto object-contain object-left md:h-16",
    priority: false,
  },
} as const;

export function BrandLogo({
  dark = false,
  variant = "horizontal",
}: {
  dark?: boolean;
  variant?: "horizontal" | "stacked";
}) {
  const { theme } = useTheme();
  const isDarkSurface = dark || theme === "dark";
  const spec = BRAND_ASSETS[variant];
  const media = isDarkSurface ? spec.dark : spec.light;

  return (
    <picture className="contents">
      <source
        media="(max-width: 767px)"
        srcSet={media.mobileWebp}
        type="image/webp"
      />
      <source srcSet={media.desktopWebp} type="image/webp" />
      <img
        src={media.fallback}
        alt="BUGBISE — Ideas Beyond Tomorrow"
        width={spec.width}
        height={spec.height}
        loading={spec.priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={spec.priority ? "high" : "low"}
        className={spec.className}
      />
    </picture>
  );
}
