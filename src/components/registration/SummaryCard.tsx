import { CheckCircle2, CircleDashed, Pencil, type LucideIcon } from "lucide-react";

export function SummaryCard({
  icon: Icon,
  title,
  complete,
  rows,
  onEdit,
}: {
  icon: LucideIcon;
  title: string;
  complete: boolean;
  rows: { label: string; value: string }[];
  onEdit: () => void;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 shadow-xs transition-shadow hover:shadow-card">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-4">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-bold text-foreground">{title}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold">
            {complete ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                <span className="text-success">Completed</span>
              </>
            ) : (
              <>
                <CircleDashed className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-muted-foreground">Incomplete</span>
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
      </div>
      <dl className="mt-4 space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-3">
            <dt className="truncate text-xs font-medium text-muted-foreground">{row.label}</dt>
            <dd className="min-w-0 text-xs font-semibold break-words text-foreground">
              {row.value || "—"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
