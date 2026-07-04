"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/context/LocaleProvider";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

const options: { locale: Locale; label: string }[] = [
  { locale: "en", label: "EN" },
  { locale: "zh", label: "中文" },
];

export function LanguageSwitcher({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const { locale, setLocale } = useLocale();
  const isLight = variant === "light";

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-sm border p-0.5",
        isLight
          ? "border-inner-border bg-inner-bg"
          : "border-white/10 bg-white/4 backdrop-blur-sm",
        className
      )}
      role="group"
      aria-label="Language"
    >
      <Globe
        className={cn(
          "ml-2 hidden h-3.5 w-3.5 sm:block",
          isLight ? "text-inner-muted" : "text-muted"
        )}
        strokeWidth={1.5}
      />
      {options.map((opt) => (
        <button
          key={opt.locale}
          type="button"
          onClick={() => setLocale(opt.locale)}
          className={cn(
            "min-w-[44px] rounded-sm px-2.5 py-1.5 font-sans text-xs font-medium tracking-wide transition-all duration-300",
            locale === opt.locale
              ? "bg-gold-vi/12 text-gold-vi font-semibold"
              : isLight
                ? "text-inner-muted hover:text-inner-text"
                : "text-muted hover:text-white"
          )}
          aria-pressed={locale === opt.locale}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
