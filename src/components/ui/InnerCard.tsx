import { cn } from "@/lib/utils";

interface InnerCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
  hover?: boolean;
}

export function InnerCard({
  children,
  className,
  accent = false,
  hover = false,
}: InnerCardProps) {
  return (
    <div
      className={cn(
        "rounded-sm border border-inner-border bg-inner-surface p-6 shadow-[0_1px_2px_rgba(5,17,31,0.04)] md:p-8",
        accent && "border-t-2 border-t-gold-vi border-inner-border",
        hover &&
          "transition-shadow duration-300 hover:border-gold/30 hover:shadow-[0_8px_32px_-12px_rgba(5,17,31,0.12)]",
        className
      )}
    >
      {children}
    </div>
  );
}
