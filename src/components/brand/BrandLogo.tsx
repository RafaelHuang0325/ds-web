import Image from "next/image";
import { cn } from "@/lib/utils";
import { BRAND } from "@/lib/brand";

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmark?: { primary: string; secondary: string };
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  size = 40,
  showWordmark = true,
  wordmark,
  variant = "dark",
  className,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="relative shrink-0 overflow-hidden"
        style={{ width: size, height: size }}
      >
        <Image
          src={BRAND.logoIcon}
          alt={BRAND.logoAlt}
          fill
          className="object-contain"
          sizes={`${size}px`}
          priority
        />
      </div>
      {showWordmark && wordmark && (
        <div className="hidden min-w-0 sm:block">
          <span
            className={cn(
              "block truncate font-sans text-[15px] font-semibold tracking-wide",
              isLight ? "text-inner-text" : "text-white"
            )}
          >
            {wordmark.primary}
          </span>
          <span
            className={cn(
              "block truncate font-sans text-[10px] font-medium tracking-[0.16em] uppercase",
              isLight ? "text-inner-muted" : "text-muted"
            )}
          >
            {wordmark.secondary}
          </span>
        </div>
      )}
    </div>
  );
}
