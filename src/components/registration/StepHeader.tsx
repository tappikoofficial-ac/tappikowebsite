import type { LucideIcon } from "lucide-react";

export function StepHeader({
  icon: Icon,
  step,
  total,
  title,
  description,
}: {
  icon: LucideIcon;
  step: number;
  total: number;
  title: string;
  description: string;
}) {
  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-b border-border pb-6">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
          Step {step} of {total}
        </p>
        <h2 className="font-display mt-1 text-xl font-semibold text-foreground sm:text-2xl">
          {title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
