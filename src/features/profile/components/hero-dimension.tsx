import { cn } from "@/lib/utils";

export function HeroDimension({
  children,
  className,
  vertical = false,
}: {
  children?: React.ReactNode;
  className?: string;
  vertical?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute hidden items-center font-mono text-xs leading-none text-muted-foreground/55 select-none lg:flex",
        vertical && "flex-col",
        className
      )}
    >
      <Arrow vertical={vertical} />
      <span className={cn("flex-1 bg-current", vertical ? "w-px" : "h-px")} />
      {children && <span className={vertical ? "py-1" : "px-1"}>{children}</span>}
      <span className={cn("flex-1 bg-current", vertical ? "w-px" : "h-px")} />
      <Arrow vertical={vertical} end />
    </div>
  );
}

function Arrow({ vertical, end }: { vertical: boolean; end?: boolean }) {
  return (
    <svg
      width="8"
      height="8"
      viewBox="0 0 8 8"
      fill="none"
      className={cn("shrink-0", vertical ? (end ? "-rotate-90" : "rotate-90") : end && "rotate-180")}
    >
      <path d="M1 4 7 1v6Z" stroke="currentColor" strokeLinejoin="round" />
    </svg>
  );
}
