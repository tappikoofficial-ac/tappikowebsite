import { ArrowLeft, Building2, ClipboardCheck, Landmark, MapPin, ScrollText, Send, Warehouse as WarehouseIcon } from "lucide-react";
import type { OnboardingState } from "@/lib/registration/types";
import { STEPS } from "@/lib/registration/types";
import { SummaryCard } from "../SummaryCard";
import { VerificationStatus } from "../VerificationStatus";
import { ProgressBar } from "../OnboardingProgress";

export function ReviewStep({
  state,
  onEdit,
  onBack,
  onSubmit,
}: {
  state: OnboardingState;
  onEdit: (step: number) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const { companyData: c, addressData: a, taxData: t, warehouses: w, bankData: b } = state;
  const done = state.completedSteps.length;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 border-b border-border pb-6">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <ClipboardCheck className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-bold tracking-[0.16em] text-primary uppercase">
            Final review
          </p>
          <h2 className="font-display mt-1 text-xl font-semibold text-foreground sm:text-2xl">
            Review your company profile
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            Check every section before submitting. You can edit any step until the Tappiko team
            starts its review.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface/70 p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-foreground">
            {done} of {STEPS.length} onboarding steps completed
          </p>
          <span className="text-sm font-bold text-primary">
            {Math.round((done / STEPS.length) * 100)}%
          </span>
        </div>
        <ProgressBar value={(done / STEPS.length) * 100} className="mt-3" />
      </div>

      <div className="grid gap-4">
        <SummaryCard
          icon={Building2}
          title="Basic Information"
          complete={state.completedSteps.includes(1)}
          onEdit={() => onEdit(1)}
          rows={[
            { label: "Company name", value: c.companyName },
            { label: "Legal name", value: c.legalBusinessName },
            {
              label: "Business type",
              value: c.businessType === "MANUFACTURER" ? "Manufacturer" : c.businessType === "WHOLESALER" ? "Wholesaler" : "",
            },
            { label: "Phone", value: c.primaryPhone },
            { label: "Email", value: c.businessEmail },
            { label: "Primary contact", value: c.primaryContact.name },
          ]}
        />
        <SummaryCard
          icon={MapPin}
          title="Business Address"
          complete={state.completedSteps.includes(2)}
          onEdit={() => onEdit(2)}
          rows={[
            { label: "Address", value: a.address },
            { label: "City / State", value: [a.city, a.state].filter(Boolean).join(", ") },
            { label: "Pincode", value: a.zip },
            { label: "Country", value: a.country },
            {
              label: "Billing address",
              value: a.billingSameAsRegistered ? "Same as registered" : a.billing.address,
            },
          ]}
        />
        <SummaryCard
          icon={ScrollText}
          title="Tax Information"
          complete={state.completedSteps.includes(3)}
          onEdit={() => onEdit(3)}
          rows={[
            { label: "GST registered", value: t.gstRegistered ? "Yes" : "No" },
            { label: "GST number", value: t.gstRegistered ? t.gstNumber : "Not applicable" },
            { label: "PAN number", value: t.panNumber },
            { label: "Documents", value: `${t.documents.length} uploaded` },
          ]}
        />
        <SummaryCard
          icon={WarehouseIcon}
          title="Warehouses"
          complete={state.completedSteps.includes(4)}
          onEdit={() => onEdit(4)}
          rows={[
            { label: "Total warehouses", value: String(w.length) },
            {
              label: "Primary warehouse",
              value: w.find((x) => x.isPrimary)?.name ?? "Not set",
            },
            {
              label: "Cities covered",
              value: Array.from(new Set(w.map((x) => x.city).filter(Boolean))).join(", "),
            },
          ]}
        />
        <SummaryCard
          icon={Landmark}
          title="Bank Details"
          complete={state.completedSteps.includes(5)}
          onEdit={() => onEdit(5)}
          rows={[
            { label: "Account holder", value: b.accountHolderName },
            {
              label: "Account number",
              value: b.accountNumber ? `•••• ${b.accountNumber.slice(-4)}` : "",
            },
            { label: "Bank / branch", value: [b.bankName, b.branch].filter(Boolean).join(" · ") },
            { label: "Currency", value: b.currency },
            { label: "Credit days", value: b.creditDays ? `${b.creditDays} days` : "" },
          ]}
        />
      </div>

      <VerificationStatus
        title="What happens after you submit"
        submitted
        state="PENDING"
        note="Onboarding completion and verification are separate. After submission your profile moves to admin review, then verification, then approval — only then does your vendor account become active."
      />

      <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center justify-between gap-3 border-t border-border bg-card/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          onClick={onSubmit}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:brightness-110"
        >
          <Send className="h-4 w-4" />
          Submit for Review
        </button>
      </div>
    </div>
  );
}
