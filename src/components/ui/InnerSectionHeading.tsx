import { cn } from "@/lib/utils";

interface InnerSectionHeadingProps {
  label: string;
  title?: string;
  className?: string;
}

export function InnerSectionHeading({ label, title, className }: InnerSectionHeadingProps) {
  return (
    <div className={cn("mb-6", className)}>
      <p className="inner-gold-label font-sans text-[11px]">{label}</p>
      {title && (
        <h2 className="mt-2 font-sans text-xl font-bold text-inner-text md:text-2xl">
          {title}
        </h2>
      )}
    </div>
  );
}
