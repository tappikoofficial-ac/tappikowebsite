import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";

export function FormActions({
  onBack,
  onNext,
  nextLabel = "Save & Continue",
  backDisabled,
  saving,
}: {
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string | undefined;
  backDisabled?: boolean | undefined;
  saving?: boolean | undefined;
}) {
  return (
    <div className="sticky bottom-0 -mx-5 mt-8 flex items-center justify-between gap-3 border-t border-border bg-card/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 lg:static lg:mx-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none">
      <button
        type="button"
        onClick={onBack}
        disabled={backDisabled}
        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:bg-surface disabled:cursor-not-allowed disabled:opacity-45 focus-visible:ring-4 focus-visible:ring-ring/20 focus-visible:outline-none"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-card transition-all hover:brightness-110 disabled:opacity-70 focus-visible:ring-4 focus-visible:ring-ring/25 focus-visible:outline-none"
      >
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {saving ? "Saving…" : nextLabel}
        {!saving ? <ArrowRight className="h-4 w-4" /> : null}
      </button>
    </div>
  );
}
