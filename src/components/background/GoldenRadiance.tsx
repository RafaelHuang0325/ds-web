"use client";

import { cn } from "@/lib/utils";

interface GoldenRadianceProps {
  intensity?: "hero" | "ambient" | "subtle";
  className?: string;
}

/** Slow breathing golden light — executive radiance, not neon */
export function GoldenRadiance({
  intensity = "hero",
  className,
}: GoldenRadianceProps) {
  const scale =
    intensity === "hero" ? 1 : intensity === "ambient" ? 0.65 : 0.4;

  return (
    <div
      className={cn("absolute inset-0 overflow-hidden", className)}
      style={{ opacity: scale }}
      aria-hidden
    >
      {/* Core radiance — slow breath */}
      <div className="gold-radiance-core" />

      {/* Secondary warm halo */}
      <div className="gold-radiance-halo" />

      {/* Flowing light streams */}
      <div className="gold-stream gold-stream-1" />
      <div className="gold-stream gold-stream-2" />
      <div className="gold-stream gold-stream-3" />

      {/* Diagonal rays */}
      <div className="gold-ray gold-ray-1" />
      <div className="gold-ray gold-ray-2" />

      {/* Sweeping shimmer band */}
      <div className="gold-shimmer-sweep" />

      {/* SVG flowing gradient mesh */}
      <svg
        className="absolute inset-0 h-full w-full gold-svg-flow"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="goldPulse" cx="50%" cy="32%" r="55%">
            <stop offset="0%" stopColor="#D6B97A" stopOpacity="0.22">
              <animate
                attributeName="stop-opacity"
                values="0.12;0.28;0.12"
                dur="9s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="45%" stopColor="#B98A2D" stopOpacity="0.08">
              <animate
                attributeName="stop-opacity"
                values="0.04;0.14;0.04"
                dur="9s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#B98A2D" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B98A2D" stopOpacity="0" />
            <stop offset="35%" stopColor="#D6B97A" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#F7F8FA" stopOpacity="0.08" />
            <stop offset="65%" stopColor="#D6B97A" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#B98A2D" stopOpacity="0" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              values="-0.3 0;0.3 0;-0.3 0"
              dur="16s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>
        <rect width="1440" height="900" fill="url(#goldPulse)" />
        <ellipse
          cx="720"
          cy="280"
          rx="520"
          ry="180"
          fill="url(#goldFlow)"
          opacity="0.7"
        />
      </svg>
    </div>
  );
}
