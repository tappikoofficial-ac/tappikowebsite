import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { OnboardingStatusBadge } from "../StatusBadge";

const pipeline = [
  { label: "Registration", state: "done" },
  { label: "Onboarding completed", state: "done" },
  { label: "Admin review", state: "active" },
  { label: "Verification", state: "todo" },
  { label: "Approved", state: "todo" },
  { label: "Active vendor", state: "todo" },
] as const;

export function CompletionStep({ onReset }: { onReset: () => void }) {
  return (
    <div className="py-4 text-center">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-success/12 text-success">
        <CheckCircle2 className="h-8 w-8" />
      </span>
      <h2 className="font-display mt-6 text-2xl font-semibold text-foreground sm:text-3xl">
        Your company profile has been submitted
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Your information is now being reviewed by the Tappiko team. We'll notify you when your
        account is approved.
      </p>
      <div className="mt-5 flex justify-center">
        <OnboardingStatusBadge status="UNDER_REVIEW" />
      </div>

      <ol className="mx-auto mt-10 grid max-w-3xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
        {pipeline.map((s, i) => (
          <li
            key={s.label}
            className={cn(
              "flex items-center gap-3 rounded-2xl border px-4 py-3.5",
              s.state === "done"
                ? "border-success/25 bg-success/8"
                : s.state === "active"
                  ? "border-primary/30 bg-accent"
                  : "border-border bg-surface/60",
            )}
          >
            <span
              className={cn(
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold",
                s.state === "done"
                  ? "bg-success text-success-foreground"
                  : s.state === "active"
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-strong text-muted-foreground",
              )}
            >
              {s.state === "done" ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-foreground">{s.label}</span>
              <span className="block text-[11px] font-medium text-muted-foreground">
                {s.state === "done" ? "Completed" : s.state === "active" ? "In progress" : "Pending"}
              </span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:brightness-110"
        >
          Go to Dashboard
          <ArrowRight className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
        >
          <RotateCcw className="h-4 w-4" />
          Start a new registration
        </button>
      </div>

      <p className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-muted-foreground">
        Reviews typically complete within 2–3 business days. Your account stays in review — it is
        not active — until verification is approved.
      </p>
    </div>
  );
}
