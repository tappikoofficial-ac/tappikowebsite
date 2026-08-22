import { cn } from "@/lib/utils";

export function TappikoLogo({
  className,
  inverted = false,
}: {
  className?: string | undefined;
  inverted?: boolean | undefined;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-xl text-base font-black",
          inverted ? "bg-primary-foreground text-primary" : "bg-primary text-primary-foreground",
        )}
        aria-hidden
      >
        T
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={cn(
            "font-display text-lg font-semibold tracking-tight",
            inverted ? "text-primary-foreground" : "text-foreground",
          )}
        >
          Tappiko
        </span>
        <span
          className={cn(
            "mt-0.5 text-[10px] font-semibold tracking-[0.18em] uppercase",
            inverted ? "text-primary-foreground/70" : "text-muted-foreground",
          )}
        >
          B2B Marketplace
        </span>
      </span>
    </span>
  );
}
