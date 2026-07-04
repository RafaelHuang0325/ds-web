import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "innerGhost" | "innerSecondary";
  size?: "default" | "lg";
  asChild?: boolean;
  href?: string;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  href,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-dark disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-gold text-navy-dark hover:bg-gold-soft hover:shadow-[0_8px_32px_-8px_rgba(185,138,45,0.45)]",
    secondary:
      "border border-white/12 bg-white/4 text-white hover:border-gold/30 hover:bg-white/6",
    ghost: "text-muted hover:text-white hover:bg-white/4",
    innerGhost:
      "text-inner-muted hover:bg-inner-bg hover:text-inner-text",
    innerSecondary:
      "border border-inner-border bg-inner-surface text-inner-text hover:border-gold/40 hover:bg-inner-bg",
  };

  const sizes = {
    default: "h-11 px-6 text-sm",
    lg: "h-14 px-8 text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
