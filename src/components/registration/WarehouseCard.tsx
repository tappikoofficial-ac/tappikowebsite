import { Clock, MapPin, Pencil, Star, Trash2, Warehouse as WarehouseIcon } from "lucide-react";
import type { Warehouse } from "@/lib/registration/types";
import { StatusBadge } from "./StatusBadge";
import { MapPreview } from "./MapPreview";

export function WarehouseCard({
  warehouse,
  onEdit,
  onRemove,
  onMakePrimary,
}: {
  warehouse: Warehouse;
  onEdit: () => void;
  onRemove: () => void;
  onMakePrimary: () => void;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-shadow hover:shadow-card">
      <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
              <WarehouseIcon className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="truncate text-sm font-bold text-foreground">{warehouse.name}</h4>
                {warehouse.isPrimary ? (
                  <StatusBadge
                    label="Primary"
                    tone="success"
                    icon={<Star className="h-3 w-3 fill-current" />}
                  />
                ) : null}
              </div>
              <p className="mt-1 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0">
                  {warehouse.address}, {warehouse.city}, {warehouse.state} {warehouse.pincode}
                </span>
              </p>
              <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                {warehouse.openingTime} – {warehouse.closingTime}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
            {!warehouse.isPrimary ? (
              <button
                type="button"
                onClick={onMakePrimary}
                className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface"
              >
                <Star className="h-3.5 w-3.5" />
                Set as primary
              </button>
            ) : null}
            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Remove
            </button>
          </div>
        </div>

        <MapPreview
          compact
          label={`${warehouse.city}, ${warehouse.state}`}
          latitude="19.1136"
          longitude="72.8697"
        />
      </div>
    </article>
  );
}
