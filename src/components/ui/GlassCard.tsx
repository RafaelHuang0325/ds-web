import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  gold?: boolean;
  hover?: boolean;
}

export function GlassCard({
  children,
  className,
  gold = false,
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-sm p-8 md:p-10",
        gold ? "glass-panel-gold" : "glass-panel",
        hover &&
          "transition-all duration-500 ease-out hover:border-white/12 hover:shadow-[0_32px_64px_-32px_rgba(5,17,31,0.8)]",
        className
      )}
    >
      {children}
    </div>
  );
}
