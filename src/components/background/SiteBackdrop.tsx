"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { assetPath } from "@/lib/asset-path";
import { GoldenRadiance } from "./GoldenRadiance";

type BackdropVariant = "global" | "hero" | "section-primary" | "section-dark";

interface SiteBackdropProps {
  variant?: BackdropVariant;
  className?: string;
  fixed?: boolean;
}

export function SiteBackdrop({
  variant = "global",
  className,
  fixed = false,
}: SiteBackdropProps) {
  const isHero = variant === "hero";
  const useHeroArt = isHero;

  return (
    <div
      className={cn(
        "pointer-events-none overflow-hidden",
        fixed
          ? "fixed inset-0 -z-10 h-full w-full"
          : "absolute inset-0 -z-0",
        className
      )}
      aria-hidden
    >
      <div className="absolute inset-0 bg-[#05111F]" />

      {useHeroArt && (
        <div
          className={cn(
            "absolute inset-0",
            fixed ? "opacity-55" : isHero ? "opacity-100" : "opacity-35"
          )}
        >
          <Image
            src={assetPath("/images/ai-backdrop-hero.png")}
            alt=""
            fill
            priority={isHero}
            quality={92}
            sizes="100vw"
            className="object-cover object-[center_28%]"
          />
        </div>
      )}

      {/* Golden radiance — hero full, global ambient */}
      {(isHero || fixed) && (
        <GoldenRadiance
          intensity={isHero ? "hero" : "ambient"}
          className={cn(
            isHero ? "z-[1] max-md:opacity-80" : "z-[1] opacity-70 max-md:opacity-35"
          )}
        />
      )}

      {!useHeroArt && (
        <div
          className="absolute inset-0"
          style={{
            background:
              variant === "section-dark"
                ? "linear-gradient(180deg, rgba(5,17,31,0.72) 0%, rgba(5,17,31,0.94) 100%)"
                : "linear-gradient(180deg, rgba(7,27,52,0.65) 0%, rgba(7,27,52,0.92) 100%)",
          }}
        />
      )}

      <div
        className="absolute inset-0 z-[2]"
        style={{
          background: isHero
            ? "linear-gradient(165deg, rgba(185,138,45,0.04) 0%, transparent 35%), linear-gradient(180deg, rgba(5,17,31,0.05) 0%, rgba(5,17,31,0.5) 58%, rgba(5,17,31,0.96) 100%)"
            : fixed
              ? "linear-gradient(180deg, rgba(5,17,31,0.35) 0%, rgba(5,17,31,0.88) 100%)"
              : "linear-gradient(180deg, rgba(5,17,31,0.25) 0%, rgba(5,17,31,0.75) 100%)",
        }}
      />

      {isHero && (
        <div className="absolute inset-x-0 top-[36%] z-[2] ai-horizon ai-horizon-glow opacity-90" />
      )}

      {isHero && (
        <>
          <div
            className="absolute -top-20 right-[8%] z-[1] h-[380px] w-[380px] rounded-full blur-[100px] ai-orb-drift-reverse opacity-40"
            style={{ background: "rgba(185,138,45,0.1)" }}
          />
          <div className="absolute bottom-[20%] left-[12%] z-[1] h-[300px] w-[300px] rounded-full bg-[#0E2A47]/50 blur-[80px] ai-orb-drift-slow opacity-35" />
        </>
      )}

      <div className="absolute inset-0 z-[3] ai-vignette" />
      <div className="absolute inset-0 z-[3] noise-overlay opacity-25" />
    </div>
  );
}
