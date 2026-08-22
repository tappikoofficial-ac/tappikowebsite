import { Check, Headset, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { STEPS } from "@/lib/registration/types";
import type { OnboardingStatus } from "@/lib/registration/types";
import { ProgressBar } from "./OnboardingProgress";
import { OnboardingStatusBadge } from "./StatusBadge";

const benefits = [
  { icon: TrendingUp, label: "Verified buyer demand from live projects" },
  { icon: ShieldCheck, label: "Escrow-backed, compliant B2B payments" },
  { icon: Headset, label: "Dedicated onboarding specialist" },
];

export function OnboardingSidebar({
  currentStep,
  completedSteps,
  progress,
  status,
  phase,
  onSelect,
}: {
  currentStep: number;
  completedSteps: number[];
  progress: number;
  status: OnboardingStatus;
  phase: "FORM" | "REVIEW" | "SUBMITTED";
  onSelect: (step: number) => void;
}) {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-6 rounded-3xl border border-border bg-card p-7 shadow-card">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-accent-foreground uppercase">
            <Sparkles className="h-3 w-3" />
            Vendor Onboarding
          </span>
          <h2 className="font-display mt-4 text-2xl font-semibold text-foreground">
            Your Tappiko setup
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Five short steps. Save and continue at any time — your progress is kept.
          </p>
        </div>

        <div className="rounded-2xl bg-surface p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-muted-foreground">
              {completedSteps.length} of {STEPS.length} steps completed
            </span>
            <span className="text-sm font-bold text-primary">{progress}%</span>
          </div>
          <ProgressBar value={progress} className="mt-3" />
          <div className="mt-3">
            <OnboardingStatusBadge status={status} />
          </div>
        </div>

        <ol className="space-y-1.5">
          {STEPS.map((step, i) => {
            const n = i + 1;
            const done = completedSteps.includes(n);
            const isCurrent = phase === "FORM" && n === currentStep;
            const reachable = done || n <= Math.max(...completedSteps, 0) + 1;
            return (
              <li key={step.key}>
                <button
                  type="button"
                  disabled={!reachable}
                  onClick={() => onSelect(n)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-2xl border px-3.5 py-3 text-left transition-all",
                    isCurrent
                      ? "border-primary/30 bg-accent shadow-xs"
                      : "border-transparent hover:border-border hover:bg-surface",
                    !reachable && "cursor-not-allowed opacity-55",
                  )}
                >
                  <span
                    className={cn(
                      "grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-bold transition-colors",
                      done
                        ? "border-success/30 bg-success text-success-foreground"
                        : isCurrent
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-surface text-muted-foreground",
                    )}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : n}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={cn(
                        "block text-sm font-semibold",
                        isCurrent ? "text-accent-foreground" : "text-foreground",
                      )}
                    >
                      {step.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                      {done ? "Completed" : isCurrent ? "In progress" : "Not started"}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="space-y-3 border-t border-border pt-5">
          {benefits.map((b) => (
            <div key={b.label} className="flex items-start gap-2.5">
              <b.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <p className="text-xs leading-relaxed text-muted-foreground">{b.label}</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
