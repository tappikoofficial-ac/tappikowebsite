import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEPS } from "@/lib/registration/types";

export function ProgressBar({ value, className }: { value: number; className?: string | undefined }) {
  return (
    <div
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-strong", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

/** Horizontal step indicator used on mobile and tablet. */
export function OnboardingProgress({
  currentStep,
  completedSteps,
  progress,
  onSelect,
}: {
  currentStep: number;
  completedSteps: number[];
  progress: number;
  onSelect: (step: number) => void;
}) {
  const active = STEPS[currentStep - 1];
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-card lg:hidden">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-sm font-semibold text-foreground">
          Step {currentStep} · {active?.title}
        </p>
        <span className="shrink-0 text-xs font-semibold text-primary">{progress}% complete</span>
      </div>
      <ProgressBar value={progress} className="mt-3" />
      <div className="mt-4 -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
        {STEPS.map((step, i) => {
          const n = i + 1;
          const done = completedSteps.includes(n);
          const isCurrent = n === currentStep;
          const reachable = done || n <= Math.max(...completedSteps, 0) + 1;
          return (
            <button
              key={step.key}
              type="button"
              disabled={!reachable}
              onClick={() => onSelect(n)}
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-all",
                isCurrent
                  ? "border-primary bg-primary text-primary-foreground"
                  : done
                    ? "border-success/30 bg-success/10 text-success"
                    : "border-border bg-surface text-muted-foreground",
                !reachable && "opacity-50",
              )}
              aria-label={`Step ${n}: ${step.title}`}
            >
              {done && !isCurrent ? <Check className="h-4 w-4" /> : n}
            </button>
          );
        })}
      </div>
    </div>
  );
}
