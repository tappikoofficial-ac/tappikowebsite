import { Crosshair, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

/** Static, non-interactive map placeholder card. */
export function MapPreview({
  label,
  latitude,
  longitude,
  className,
  compact,
}: {
  label: string;
  latitude: string;
  longitude: string;
  className?: string | undefined;
  compact?: boolean | undefined;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-surface",
        compact ? "h-32" : "h-56",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />
      <div
        className="absolute -top-6 -left-10 h-40 w-72 rotate-12 bg-surface-strong/80"
        aria-hidden
      />
      <div className="absolute right-6 bottom-4 h-24 w-40 rounded-xl bg-accent/50" aria-hidden />
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift">
            <MapPin className="h-5 w-5" />
          </span>
          <p className="max-w-[16rem] px-3 text-xs font-semibold text-foreground">{label}</p>
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-border bg-card/90 px-3 py-2 backdrop-blur">
        <span className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
          <Crosshair className="h-3.5 w-3.5 text-primary" />
          {latitude || "—"}, {longitude || "—"}
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">Preview only</span>
      </div>
    </div>
  );
}
