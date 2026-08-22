import { Check, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { VerificationState } from "@/lib/registration/types";
import { verificationMeta, VerificationBadge } from "./StatusBadge";

const order: VerificationState[] = ["PENDING", "IN_REVIEW", "APPROVED"];

export function VerificationStatus({
  title,
  submitted,
  state,
  note,
}: {
  title: string;
  submitted: boolean;
  state: VerificationState;
  note?: string | undefined;
}) {
  const meta = verificationMeta[state];
  const activeIndex = state === "REJECTED" ? 1 : order.indexOf(state);

  return (
    <div className="rounded-2xl border border-border bg-surface/70 p-5">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card text-primary shadow-xs">
          <ShieldCheck className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-bold text-foreground">{title}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{meta.description}</p>
        </div>
        <VerificationBadge state={state} />
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card px-3.5 py-3">
          <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
            Submitted
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-foreground">
            {submitted ? (
              <>
                <Check className="h-4 w-4 text-success" /> Details provided
              </>
            ) : (
              "Not provided yet"
            )}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card px-3.5 py-3">
          <p className="text-[11px] font-bold tracking-[0.12em] text-muted-foreground uppercase">
            Verified
          </p>
          <p className="mt-1 text-sm font-semibold text-foreground">
            {state === "APPROVED" ? "Verified by Tappiko" : "Not verified yet"}
          </p>
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2">
        {order.map((s, i) => (
          <div key={s} className="flex min-w-0 flex-1 items-center gap-2">
            <span
              className={cn(
                "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[10px] font-bold",
                i <= activeIndex
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground",
              )}
            >
              {i + 1}
            </span>
            <span className="min-w-0 truncate text-[11px] font-semibold text-muted-foreground">
              {verificationMeta[s].label}
            </span>
            {i < order.length - 1 ? <span className="h-px min-w-3 flex-1 bg-border" /> : null}
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
        {note ??
          "Submitting details does not mean they are verified. The Tappiko team reviews every submission before your account is activated."}
      </p>
    </div>
  );
}
