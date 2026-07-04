"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
  featured?: boolean;
  badge?: string;
}

interface NavDropdownProps {
  label: string;
  href: string;
  items: NavDropdownItem[];
  viewAllLabel: string;
  variant?: "light" | "dark";
}

export function NavDropdown({
  label,
  href,
  items,
  viewAllLabel,
  variant = "dark",
}: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const isLight = variant === "light";

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={href}
        className={cn(
          "inline-flex items-center gap-1 font-sans text-sm transition-colors duration-300",
          isLight
            ? "text-inner-muted hover:text-inner-text"
            : "text-muted hover:text-white"
        )}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </Link>

      <div
        className={cn(
          "absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3 transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        )}
      >
        <div
          className={cn(
            "overflow-hidden rounded-sm border p-2 shadow-2xl",
            isLight
              ? "border-inner-border bg-inner-surface shadow-[0_16px_48px_-16px_rgba(5,17,31,0.15)]"
              : "border-white/10 bg-navy-dark/95 backdrop-blur-xl"
          )}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-sm px-4 py-3 transition-colors",
                item.featured
                  ? isLight
                    ? "border border-gold-vi/25 bg-gold-vi/5 hover:bg-gold-vi/10"
                    : "border border-gold/20 bg-gold/8 hover:bg-gold/12"
                  : isLight
                    ? "hover:bg-inner-bg"
                    : "hover:bg-white/5"
              )}
            >
              {item.badge && (
                <span className="mb-1.5 block font-sans text-[10px] font-bold tracking-[0.16em] text-gold-vi uppercase">
                  {item.badge}
                </span>
              )}
              <span
                className={cn(
                  "block font-sans text-sm font-medium",
                  item.featured
                    ? isLight
                      ? "text-gold-vi"
                      : "text-gold"
                    : isLight
                      ? "text-inner-text"
                      : "text-white"
                )}
              >
                {item.label}
              </span>
              {item.description && (
                <span
                  className={cn(
                    "mt-1 block font-sans text-xs leading-relaxed",
                    isLight ? "text-inner-muted" : "text-muted"
                  )}
                >
                  {item.description}
                </span>
              )}
            </Link>
          ))}
          <div
            className={cn(
              "mt-1 border-t px-4 py-3",
              isLight ? "border-inner-border" : "border-white/8"
            )}
          >
            <Link
              href={href}
              className="font-sans text-xs font-bold tracking-wide text-gold-vi transition-colors hover:text-gold"
            >
              {viewAllLabel} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
