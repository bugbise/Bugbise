import type { CSSProperties } from "react";
import type { Mode } from "@/data/site";

const FLOATING_BOXES = [
  {
    id: "box-tl",
    className: "left-[6%] top-[14%] h-24 w-44 md:h-28 md:w-56",
    delay: "0s",
    duration: "9s",
    y: "-14px",
  },
  {
    id: "box-tr",
    className: "right-[8%] top-[18%] h-36 w-28 md:h-44 md:w-36",
    delay: "1.2s",
    duration: "11s",
    y: "16px",
  },
  {
    id: "box-ml",
    className: "left-[12%] top-[48%] h-32 w-52 md:h-40 md:w-64",
    delay: "0.6s",
    duration: "10s",
    y: "-18px",
  },
  {
    id: "box-mr",
    className: "right-[14%] top-[56%] h-24 w-48 md:h-32 md:w-60",
    delay: "2.1s",
    duration: "12s",
    y: "14px",
  },
  {
    id: "box-bl",
    className: "left-[18%] bottom-[12%] h-28 w-40 md:h-36 md:w-52",
    delay: "1.5s",
    duration: "10.5s",
    y: "-12px",
  },
  {
    id: "box-br",
    className: "right-[7%] bottom-[16%] h-40 w-32 md:h-48 md:w-44",
    delay: "0.9s",
    duration: "9.5s",
    y: "15px",
  },
];

const PULSE_CELLS = [
  "left-[72px] top-[144px]",
  "left-[288px] top-[72px]",
  "right-[144px] top-[216px]",
  "left-[216px] top-[504px]",
  "right-[288px] top-[432px]",
  "left-[144px] bottom-[144px]",
  "right-[216px] bottom-[216px]",
];

export function AnimatedBackdrop({ mode = "growth" }: { mode?: Mode }) {
  const rot = mode === "innovation" ? "1.5deg" : "-1deg";
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Continuous full-page animated rectangular grid */}
      <div className="bg-grid-animated absolute inset-0" />

      {/* Subtle vertical architectural columns across the whole page */}
      <div className="container relative h-full">
        <div className="grid h-full grid-cols-2 md:grid-cols-4">
          <div className="border-l border-black/[0.045] dark:border-white/[0.04]" />
          <div className="border-l border-black/[0.045] dark:border-white/[0.04]" />
          <div className="hidden border-l border-black/[0.045] md:block dark:border-white/[0.04]" />
          <div className="hidden border-x border-black/[0.045] md:block dark:border-white/[0.04]" />
        </div>
      </div>

      {/* Grid-aligned rectangular cells with subtle breathing glow */}
      {PULSE_CELLS.map((position, idx) => (
        <div
          key={position}
          className={`bg-cell-pulse absolute hidden h-[72px] w-[72px] border border-[#d7b873]/25 bg-[#d7b873]/[0.04] md:block ${position}`}
          style={{ animationDelay: `${idx * 1.1}s` }}
        />
      ))}

      {/* Floating rectangular wireframe boxes across the full page */}
      {FLOATING_BOXES.map(box => (
        <div
          key={box.id}
          className={`bg-box-float absolute border border-[#d7b873]/25 bg-[#d7b873]/[0.025] dark:border-[#d7b873]/20 dark:bg-[#d7b873]/[0.03] ${box.className}`}
          style={
            {
              "--box-y": box.y,
              "--box-rot": rot,
              animationDuration: box.duration,
              animationDelay: box.delay,
            } as CSSProperties
          }
        >
          <span className="absolute -left-[3px] -top-[3px] h-1.5 w-1.5 bg-[#d7b873]/60" />
          <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 bg-[#d7b873]/60" />
        </div>
      ))}

      {/* Slow ambient gold sweep line */}
      <div className="bg-scan-line absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#d7b873]/40 to-transparent" />
    </div>
  );
}
