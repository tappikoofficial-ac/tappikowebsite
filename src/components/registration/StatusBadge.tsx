import { AlertTriangle, CheckCircle2, Circle, Clock, Loader2, ShieldCheck, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OnboardingStatus, VerificationState } from "@/lib/registration/types";

type Tone = "neutral" | "info" | "success" | "warning" | "danger";

const toneClass: Record<Tone, string> = {
  neutral: "bg-surface-strong text-muted-foreground border-border",
  info: "bg-info/10 text-info border-info/25",
  success: "bg-success/10 text-success border-success/25",
  warning: "bg-warning/15 text-warning-foreground border-warning/35",
  danger: "bg-destructive/10 text-destructive border-destructive/25",
};

export function StatusBadge({
  label,
  tone = "neutral",
  icon,
  className,
}: {
  label: string;
  tone?: Tone | undefined;
  icon?: React.ReactNode | undefined;
  className?: string | undefined;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        toneClass[tone],
        className,
      )}
    >
      {icon}
      {label}
    </span>
  );
}

const onboardingMeta: Record<OnboardingStatus, { label: string; tone: Tone; icon: React.ReactNode }> = {
  NOT_STARTED: { label: "Not started", tone: "neutral", icon: <Circle className="h-3.5 w-3.5" /> },
  IN_PROGRESS: { label: "In progress", tone: "info", icon: <Loader2 className="h-3.5 w-3.5" /> },
  COMPLETED: { label: "Completed", tone: "success", icon: <CheckCircle2 className="h-3.5 w-3.5" /> },
  UNDER_REVIEW: { label: "Under review", tone: "warning", icon: <Clock className="h-3.5 w-3.5" /> },
  APPROVED: { label: "Approved", tone: "success", icon: <ShieldCheck className="h-3.5 w-3.5" /> },
  CORRECTION_REQUIRED: {
    label: "Correction required",
    tone: "warning",
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  REJECTED: { label: "Rejected", tone: "danger", icon: <XCircle className="h-3.5 w-3.5" /> },
};

export function OnboardingStatusBadge({ status, className }: { status: OnboardingStatus; className?: string | undefined }) {
  const meta = onboardingMeta[status];
  return <StatusBadge label={meta.label} tone={meta.tone} icon={meta.icon} className={className} />;
}

export const verificationMeta: Record<
  VerificationState,
  { label: string; tone: Tone; icon: React.ReactNode; description: string }
> = {
  PENDING: {
    label: "Pending",
    tone: "neutral",
    icon: <Clock className="h-3.5 w-3.5" />,
    description: "Submitted details are queued and have not been checked yet.",
  },
  IN_REVIEW: {
    label: "In review",
    tone: "info",
    icon: <Loader2 className="h-3.5 w-3.5" />,
    description: "The Tappiko compliance team is currently verifying this information.",
  },
  APPROVED: {
    label: "Approved",
    tone: "success",
    icon: <ShieldCheck className="h-3.5 w-3.5" />,
    description: "Verified successfully. No further action is required.",
  },
  REJECTED: {
    label: "Rejected",
    tone: "danger",
    icon: <XCircle className="h-3.5 w-3.5" />,
    description: "Verification failed. Please re-upload correct information.",
  },
};

export function VerificationBadge({ state }: { state: VerificationState }) {
  const meta = verificationMeta[state];
  return <StatusBadge label={meta.label} tone={meta.tone} icon={meta.icon} />;
}
