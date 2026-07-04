"use client";

import { cn } from "@/lib/utils";

interface GuideVerticalsProps {
  className?: string;
}

/** Subtle vertical guide lines — editorial grid reference */
export function GuideVerticals({ className }: GuideVerticalsProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-y-0 inset-x-0", className)}
      aria-hidden
    >
      <div className="mx-auto flex h-full max-w-[1440px] justify-between px-[120px]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-full w-px bg-white/6" />
        ))}
      </div>
    </div>
  );
}
