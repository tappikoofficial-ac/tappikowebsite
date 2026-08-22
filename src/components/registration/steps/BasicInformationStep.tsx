import { Building2, ImagePlus, Phone, Plus, Trash2, UserRound } from "lucide-react";
import type { CompanyData } from "@/lib/registration/types";
import type { Errors } from "@/lib/registration/validation";
import { Field, SectionTitle, SelectInput, TextInput } from "../Field";
import { StepHeader } from "../StepHeader";

export function BasicInformationStep({
  data,
  setData,
  errors,
}: {
  data: CompanyData;
  setData: (updater: (prev: CompanyData) => CompanyData) => void;
  errors: Errors;
}) {
  const set = <K extends keyof CompanyData>(key: K, value: CompanyData[K]) =>
    setData((p) => ({ ...p, [key]: value }));

  return (
    <div className="space-y-8">
      <StepHeader
        icon={Building2}
        step={1}
        total={5}
        title="Basic Company Information"
        description="This information appears on your Tappiko storefront and on every quotation you send."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company Name" htmlFor="companyName" required error={errors["companyName"]} hint="The name buyers will see on Tappiko.">
          <TextInput
            id="companyName"
            value={data.companyName}
            invalid={!!errors["companyName"]}
            onChange={(e) => set("companyName", e.target.value)}
            placeholder="Nordica Interiors Pvt. Ltd."
          />
        </Field>
        <Field label="Legal Business Name" htmlFor="legalBusinessName" required error={errors["legalBusinessName"]} hint="Exactly as registered with the authorities.">
          <TextInput
            id="legalBusinessName"
            value={data.legalBusinessName}
            invalid={!!errors["legalBusinessName"]}
            onChange={(e) => set("legalBusinessName", e.target.value)}
            placeholder="Nordica Interiors Private Limited"
          />
        </Field>
        <Field label="Trade Name" htmlFor="tradeName" hint="Optional brand or 'doing business as' name.">
          <TextInput
            id="tradeName"
            value={data.tradeName}
            onChange={(e) => set("tradeName", e.target.value)}
            placeholder="Nordica Studio"
          />
        </Field>
        <Field label="Business Type" htmlFor="businessType" required error={errors["businessType"]}>
          <SelectInput
            id="businessType"
            value={data.businessType}
            invalid={!!errors["businessType"]}
            onChange={(e) => set("businessType", e.target.value as CompanyData["businessType"])}
          >
            <option value="">Select business type</option>
            <option value="MANUFACTURER">Manufacturer</option>
            <option value="WHOLESALER">Wholesaler</option>
          </SelectInput>
        </Field>
        <Field label="Primary Phone" htmlFor="primaryPhone" required error={errors["primaryPhone"]}>
          <TextInput
            id="primaryPhone"
            value={data.primaryPhone}
            invalid={!!errors["primaryPhone"]}
            onChange={(e) => set("primaryPhone", e.target.value)}
            placeholder="+91 98200 12345"
          />
        </Field>
        <Field label="Business Email" htmlFor="businessEmail" required error={errors["businessEmail"]}>
          <TextInput
            id="businessEmail"
            type="email"
            value={data.businessEmail}
            invalid={!!errors["businessEmail"]}
            onChange={(e) => set("businessEmail", e.target.value)}
            placeholder="sales@nordica.com"
          />
        </Field>
        <Field label="Website" htmlFor="website" error={errors["website"]} hint="Optional, but improves buyer trust." className="sm:col-span-2">
          <TextInput
            id="website"
            value={data.website}
            invalid={!!errors["website"]}
            onChange={(e) => set("website", e.target.value)}
            placeholder="https://www.nordica.com"
          />
        </Field>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<Phone className="h-4 w-4" />}
          title="Alternative phone numbers"
          hint="Add backup numbers so buyers can always reach your sales desk."
        />
        <div className="space-y-3">
          {data.altPhones.map((phone, i) => (
            <div key={i} className="flex items-center gap-2">
              <TextInput
                value={phone}
                aria-label={`Alternative phone ${i + 1}`}
                onChange={(e) =>
                  set(
                    "altPhones",
                    data.altPhones.map((p, idx) => (idx === i ? e.target.value : p)),
                  )
                }
                placeholder="+91 22 4000 1234"
              />
              <button
                type="button"
                aria-label="Remove phone number"
                onClick={() => set("altPhones", data.altPhones.filter((_, idx) => idx !== i))}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground transition-colors hover:border-destructive/30 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => set("altPhones", [...data.altPhones, ""])}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          >
            <Plus className="h-4 w-4" /> Add phone number
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<ImagePlus className="h-4 w-4" />}
          title="Company logo"
          hint="Square PNG or SVG, at least 512×512px. Used across your storefront."
        />
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface/60 p-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-dashed border-border bg-card text-muted-foreground">
            <ImagePlus className="h-6 w-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">
              {data.logoName || "No logo uploaded"}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">PNG, SVG or JPG · up to 5 MB</p>
          </div>
          <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-surface">
            Upload logo
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => set("logoName", e.target.files?.[0]?.name ?? "")}
            />
          </label>
        </div>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<UserRound className="h-4 w-4" />}
          title="Primary contact person"
          hint="Tappiko's onboarding team will coordinate with this person."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full Name" required error={errors["primaryContact.name"]}>
            <TextInput
              value={data.primaryContact.name}
              invalid={!!errors["primaryContact.name"]}
              onChange={(e) =>
                set("primaryContact", { ...data.primaryContact, name: e.target.value })
              }
              placeholder="Ananya Rao"
            />
          </Field>
          <Field label="Designation">
            <TextInput
              value={data.primaryContact.designation}
              onChange={(e) =>
                set("primaryContact", { ...data.primaryContact, designation: e.target.value })
              }
              placeholder="Head of Sales"
            />
          </Field>
          <Field label="Phone" required error={errors["primaryContact.phone"]}>
            <TextInput
              value={data.primaryContact.phone}
              invalid={!!errors["primaryContact.phone"]}
              onChange={(e) =>
                set("primaryContact", { ...data.primaryContact, phone: e.target.value })
              }
              placeholder="+91 98200 12345"
            />
          </Field>
          <Field label="Email" required error={errors["primaryContact.email"]}>
            <TextInput
              type="email"
              value={data.primaryContact.email}
              invalid={!!errors["primaryContact.email"]}
              onChange={(e) =>
                set("primaryContact", { ...data.primaryContact, email: e.target.value })
              }
              placeholder="ananya@nordica.com"
            />
          </Field>
        </div>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<UserRound className="h-4 w-4" />}
          title="Additional contacts"
          hint="Optional. Add accounts, logistics or after-sales contacts."
        />
        {data.additionalContacts.map((c, i) => (
          <div key={c.id} className="rounded-2xl border border-border bg-surface/50 p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-foreground">Contact {i + 2}</p>
              <button
                type="button"
                onClick={() =>
                  set(
                    "additionalContacts",
                    data.additionalContacts.filter((x) => x.id !== c.id),
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["name", "Full Name", "Rahul Mehta"],
                  ["designation", "Designation", "Logistics Manager"],
                  ["phone", "Phone", "+91 98111 22334"],
                  ["email", "Email", "rahul@nordica.com"],
                ] as const
              ).map(([key, label, placeholder]) => (
                <Field key={key} label={label}>
                  <TextInput
                    value={c[key]}
                    placeholder={placeholder}
                    onChange={(e) =>
                      set(
                        "additionalContacts",
                        data.additionalContacts.map((x) =>
                          x.id === c.id ? { ...x, [key]: e.target.value } : x,
                        ),
                      )
                    }
                  />
                </Field>
              ))}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            set("additionalContacts", [
              ...data.additionalContacts,
              {
                id: `contact-${Date.now()}`,
                name: "",
                designation: "",
                phone: "",
                email: "",
              },
            ])
          }
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
        >
          <Plus className="h-4 w-4" /> Add contact person
        </button>
      </div>
    </div>
  );
}
