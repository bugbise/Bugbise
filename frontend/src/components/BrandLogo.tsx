import { useTheme } from "@/contexts/ThemeContext";

export function BrandLogo({
  dark = false,
  variant = "horizontal",
}: {
  dark?: boolean;
  variant?: "horizontal" | "stacked";
}) {
  const { theme } = useTheme();
  const isDarkSurface = dark || theme === "dark";

  if (variant === "stacked") {
    return (
      <img
        src={
          isDarkSurface ? "/bugbise-logo-dark.png" : "/bugbise-logo-light.png"
        }
        alt="BUGBISE — Ideas Beyond Tomorrow"
        className="h-14 w-auto object-contain object-left md:h-16"
      />
    );
  }

  return (
    <img
      src={isDarkSurface ? "/bugbise-nav-dark.png" : "/bugbise-nav-light.png"}
      alt="BUGBISE — Ideas Beyond Tomorrow"
      className="h-10 w-auto object-contain object-left md:h-11"
    />
  );
}
