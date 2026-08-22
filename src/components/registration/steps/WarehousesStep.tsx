import { useState } from "react";
import { AlertCircle, PackageOpen, Plus, Warehouse as WarehouseIcon, X } from "lucide-react";
import type { Warehouse } from "@/lib/registration/types";
import { validateWarehouseDraft, type Errors } from "@/lib/registration/validation";
import { Field, SelectInput, TextArea, TextInput, Toggle } from "../Field";
import { StepHeader } from "../StepHeader";
import { WarehouseCard } from "../WarehouseCard";

const emptyDraft = (isFirst: boolean): Warehouse => ({
  id: `wh-${Date.now()}`,
  name: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  openingTime: "09:00",
  closingTime: "18:00",
  isPrimary: isFirst,
});

const hours = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, "0")}:00`);

export function WarehousesStep({
  warehouses,
  setWarehouses,
  errors,
}: {
  warehouses: Warehouse[];
  setWarehouses: (updater: (prev: Warehouse[]) => Warehouse[]) => void;
  errors: Errors;
}) {
  const [draft, setDraft] = useState<Warehouse | null>(null);
  const [draftErrors, setDraftErrors] = useState<Errors>({});

  const save = () => {
    if (!draft) return;
    const e = validateWarehouseDraft(draft);
    setDraftErrors(e);
    if (Object.keys(e).length > 0) return;
    setWarehouses((prev) => {
      const exists = prev.some((w) => w.id === draft.id);
      const next = exists ? prev.map((w) => (w.id === draft.id ? draft : w)) : [...prev, draft];
      return draft.isPrimary ? next.map((w) => ({ ...w, isPrimary: w.id === draft.id })) : next;
    });
    setDraft(null);
    setDraftErrors({});
  };

  return (
    <div className="space-y-8">
      <StepHeader
        icon={WarehouseIcon}
        step={4}
        total={5}
        title="Warehouse Locations"
        description="Warehouses drive inventory allocation, delivery estimates and shipping zones on Tappiko."
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">
          {warehouses.length} warehouse{warehouses.length === 1 ? "" : "s"} added
        </p>
        <button
          type="button"
          onClick={() => {
            setDraft(emptyDraft(warehouses.length === 0));
            setDraftErrors({});
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-xs transition-all hover:brightness-110"
        >
          <Plus className="h-4 w-4" /> Add Warehouse
        </button>
      </div>

      {errors["warehouses"] ? (
        <p className="flex items-center gap-2 rounded-xl border border-destructive/25 bg-destructive/8 px-4 py-3 text-xs font-semibold text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {errors["warehouses"]}
        </p>
      ) : null}

      {draft ? (
        <div className="rounded-2xl border border-primary/25 bg-accent/40 p-5">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-foreground">
              {warehouses.some((w) => w.id === draft.id) ? "Edit warehouse" : "New warehouse"}
            </h3>
            <button
              type="button"
              aria-label="Cancel"
              onClick={() => setDraft(null)}
              className="grid h-8 w-8 place-items-center rounded-lg border border-border bg-card text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-5">
            <Field label="Warehouse Name" required error={draftErrors["name"]}>
              <TextInput
                value={draft.name}
                invalid={!!draftErrors["name"]}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="Bhiwandi Fulfilment Centre"
              />
            </Field>
            <Field label="Address" required error={draftErrors["address"]}>
              <TextArea
                value={draft.address}
                invalid={!!draftErrors["address"]}
                onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                placeholder="Warehouse 14, Industrial Estate, Kalyan Road"
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="City" required error={draftErrors["city"]}>
                <TextInput
                  value={draft.city}
                  invalid={!!draftErrors["city"]}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  placeholder="Bhiwandi"
                />
              </Field>
              <Field label="State" required error={draftErrors["state"]}>
                <TextInput
                  value={draft.state}
                  invalid={!!draftErrors["state"]}
                  onChange={(e) => setDraft({ ...draft, state: e.target.value })}
                  placeholder="Maharashtra"
                />
              </Field>
              <Field label="Pincode" required error={draftErrors["pincode"]}>
                <TextInput
                  value={draft.pincode}
                  invalid={!!draftErrors["pincode"]}
                  onChange={(e) => setDraft({ ...draft, pincode: e.target.value })}
                  placeholder="421302"
                />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Opens at">
                <SelectInput
                  value={draft.openingTime}
                  onChange={(e) => setDraft({ ...draft, openingTime: e.target.value })}
                >
                  {hours.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </SelectInput>
              </Field>
              <Field label="Closes at">
                <SelectInput
                  value={draft.closingTime}
                  onChange={(e) => setDraft({ ...draft, closingTime: e.target.value })}
                >
                  {hours.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </SelectInput>
              </Field>
            </div>
            <Toggle
              label="Primary warehouse"
              description="Default location for inventory, pickups and returns."
              checked={draft.isPrimary}
              onChange={(v) => setDraft({ ...draft, isPrimary: v })}
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={save}
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                Save warehouse
              </button>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {warehouses.length === 0 && !draft ? (
        <div className="rounded-2xl border border-dashed border-border bg-surface/60 px-6 py-14 text-center">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-card text-muted-foreground shadow-xs">
            <PackageOpen className="h-6 w-6" />
          </span>
          <h3 className="mt-4 text-base font-bold text-foreground">No warehouses added yet</h3>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Add at least one warehouse to manage inventory and fulfil orders.
          </p>
          <button
            type="button"
            onClick={() => setDraft(emptyDraft(true))}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" /> Add Warehouse
          </button>
        </div>
      ) : null}

      <div className="space-y-4">
        {warehouses.map((w) => (
          <WarehouseCard
            key={w.id}
            warehouse={w}
            onEdit={() => {
              setDraft(w);
              setDraftErrors({});
            }}
            onRemove={() => setWarehouses((prev) => prev.filter((x) => x.id !== w.id))}
            onMakePrimary={() =>
              setWarehouses((prev) => prev.map((x) => ({ ...x, isPrimary: x.id === w.id })))
            }
          />
        ))}
      </div>
    </div>
  );
}
