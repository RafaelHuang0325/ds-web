import { cn } from "@/lib/utils";

export function PageContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-[1440px] px-5 py-12 sm:px-10 sm:py-16 xl:px-[120px]",
        className
      )}
    >
      {children}
    </div>
  );
}
