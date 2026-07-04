import { cn } from "@/lib/utils";

interface StatBlockProps {
  value: string;
  label: string;
  suffix?: string;
  className?: string;
}

export function StatBlock({ value, label, suffix, className }: StatBlockProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline gap-1">
        <span className="font-display text-4xl font-medium tracking-tight text-white md:text-5xl">
          {value}
        </span>
        {suffix && (
          <span className="font-sans text-lg text-gold">{suffix}</span>
        )}
      </div>
      <p className="font-sans text-sm leading-relaxed text-muted">{label}</p>
    </div>
  );
}
