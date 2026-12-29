"use client"

import { useId } from "react"
import { cn } from "@/lib/utils"

/**
 * The Coinly wordmark: a solid circle with the name starting at its center, so
 * the first letters sit inside it in the reverse color. Drawn in SVG so it follows
 * the theme. `inverse` forces the white version, for full color backgrounds.
 */
export const Logo = ({ className, inverse = false }: { className?: string; inverse?: boolean }) => {
  const clipId = `${useId().replace(/:/g, "")}-logo`;
  const word = (
    <text x="20.5" y="26.5" fontSize="19" fontWeight="600" letterSpacing="-0.6">
      coinly.
    </text>
  );

  return (
    <a href="#" aria-label="Coinly home" className={cn("shrink-0 transition-opacity hover:opacity-80", className)}>
      <svg viewBox="0 0 92 40" width={92} height={40} aria-hidden className="block">
        <defs>
          <clipPath id={clipId}>
            <circle cx="20" cy="20" r="20" />
          </clipPath>
        </defs>
        <circle cx="20" cy="20" r="20" className={inverse ? "fill-white" : "fill-foreground"} />
        {/* Outside the circle */}
        <g className={inverse ? "fill-white" : "fill-foreground"}>{word}</g>
        {/* The same letters, clipped to the circle in the reverse color */}
        <g clipPath={`url(#${clipId})`} className={inverse ? "fill-gray-950" : "fill-background"}>
          {word}
        </g>
      </svg>
    </a>
  );
};
