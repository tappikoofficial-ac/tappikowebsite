import { MapPin, Receipt } from "lucide-react";
import type { AddressData } from "@/lib/registration/types";
import type { Errors } from "@/lib/registration/validation";
import { Checkbox, Field, SectionTitle, TextArea, TextInput } from "../Field";
import { StepHeader } from "../StepHeader";
import { MapPreview } from "../MapPreview";

export function BusinessAddressStep({
  data,
  setData,
  errors,
}: {
  data: AddressData;
  setData: (updater: (prev: AddressData) => AddressData) => void;
  errors: Errors;
}) {
  const set = <K extends keyof AddressData>(key: K, value: AddressData[K]) =>
    setData((p) => ({ ...p, [key]: value }));

  return (
    <div className="space-y-8">
      <StepHeader
        icon={MapPin}
        step={2}
        total={5}
        title="Business Address"
        description="Your registered address is used for compliance checks, invoicing and buyer trust signals."
      />

      <div className="space-y-5">
        <SectionTitle icon={<MapPin className="h-4 w-4" />} title="Registered business address" />
        <Field label="Address" required error={errors["address"]} hint="Building, street, area and landmark.">
          <TextArea
            value={data.address}
            invalid={!!errors["address"]}
            onChange={(e) => set("address", e.target.value)}
            placeholder="Unit 402, Design Quarter, Linking Road, Bandra West"
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="City" required error={errors["city"]}>
            <TextInput value={data.city} invalid={!!errors["city"]} onChange={(e) => set("city", e.target.value)} placeholder="Mumbai" />
          </Field>
          <Field label="State" required error={errors["state"]}>
            <TextInput value={data.state} invalid={!!errors["state"]} onChange={(e) => set("state", e.target.value)} placeholder="Maharashtra" />
          </Field>
          <Field label="ZIP / Pincode" required error={errors["zip"]}>
            <TextInput value={data.zip} invalid={!!errors["zip"]} onChange={(e) => set("zip", e.target.value)} placeholder="400050" />
          </Field>
          <Field label="Country" required error={errors["country"]}>
            <TextInput value={data.country} invalid={!!errors["country"]} onChange={(e) => set("country", e.target.value)} placeholder="India" />
          </Field>
        </div>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<MapPin className="h-4 w-4" />}
          title="Location preview"
          hint="Pin coordinates help buyers estimate delivery timelines."
        />
        <MapPreview
          label={
            data.city ? `${data.city}${data.state ? `, ${data.state}` : ""}` : "Enter an address to preview the location"
          }
          latitude={data.latitude}
          longitude={data.longitude}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Latitude" hint="Auto-detected. Adjust if needed.">
            <TextInput value={data.latitude} onChange={(e) => set("latitude", e.target.value)} placeholder="19.0760" />
          </Field>
          <Field label="Longitude" hint="Auto-detected. Adjust if needed.">
            <TextInput value={data.longitude} onChange={(e) => set("longitude", e.target.value)} placeholder="72.8777" />
          </Field>
        </div>
      </div>

      <div className="space-y-5">
        <SectionTitle icon={<Receipt className="h-4 w-4" />} title="Billing address" />
        <Checkbox
          label="Billing address is the same as registered address"
          description="Uncheck to add a separate address for invoices and settlements."
          checked={data.billingSameAsRegistered}
          onChange={(v) => set("billingSameAsRegistered", v)}
        />
        {!data.billingSameAsRegistered ? (
          <div className="space-y-5 rounded-2xl border border-border bg-surface/50 p-5">
            <Field label="Billing Address" required error={errors["billing.address"]}>
              <TextArea
                value={data.billing.address}
                invalid={!!errors["billing.address"]}
                onChange={(e) => set("billing", { ...data.billing, address: e.target.value })}
                placeholder="Accounts Department, Tower B, Andheri East"
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="City" required error={errors["billing.city"]}>
                <TextInput
                  value={data.billing.city}
                  invalid={!!errors["billing.city"]}
                  onChange={(e) => set("billing", { ...data.billing, city: e.target.value })}
                />
              </Field>
              <Field label="State" required error={errors["billing.state"]}>
                <TextInput
                  value={data.billing.state}
                  invalid={!!errors["billing.state"]}
                  onChange={(e) => set("billing", { ...data.billing, state: e.target.value })}
                />
              </Field>
              <Field label="ZIP / Pincode" required error={errors["billing.zip"]}>
                <TextInput
                  value={data.billing.zip}
                  invalid={!!errors["billing.zip"]}
                  onChange={(e) => set("billing", { ...data.billing, zip: e.target.value })}
                />
              </Field>
              <Field label="Country" required>
                <TextInput
                  value={data.billing.country}
                  onChange={(e) => set("billing", { ...data.billing, country: e.target.value })}
                />
              </Field>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
