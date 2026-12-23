import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({
  variant = "dark",
  showWordmark = true,
  size = "md",
}: BrandLogoProps) {
  const strokeColor = variant === "light" ? "#FAFAF7" : "#1C3A2C";
  const dotColor = variant === "light" ? "#D49A5E" : "#9E5E24";
  const textColor = variant === "light" ? "text-craie" : "text-encre";

  const iconDim = size === "lg" ? "h-12 w-12" : size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const textClass =
    size === "lg"
      ? "text-2xl sm:text-3xl"
      : size === "sm"
        ? "text-lg"
        : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        viewBox="0 0 56 56"
        fill="none"
        className={`${iconDim} shrink-0`}
        aria-hidden="true"
      >
        <g
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 46V27C12 16.5 19.8 9 28 9C36.2 9 44 16.5 44 27V46" />
          <path d="M21 16C15.5 19 11.5 26.5 11.5 35.5C11.5 39.2 13.5 41.5 16 41.5C18.8 41.5 20.5 38.5 20.5 34.5" />
          <path d="M35 16C40.5 19 44.5 26.5 44.5 35.5C44.5 39.2 42.5 41.5 40 41.5C37.2 41.5 35.5 38.5 35.5 34.5" />
          <path d="M22.5 30.5C22.5 27 25 24.5 28 24.5C31 24.5 33.5 27 33.5 30.5" />
          <path d="M26 34.5L28 36.2L30 34.5" />
          <path d="M8 46H48" />
        </g>
        <circle cx="28" cy="17.5" r="2.3" fill={dotColor} />
      </svg>
      {showWordmark ? (
        <span
          className={`font-display font-semibold tracking-[-0.025em] leading-none ${textClass} ${textColor}`}
        >
          Maison Clapier
        </span>
      ) : null}
    </span>
  );
}
