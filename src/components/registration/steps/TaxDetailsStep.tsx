import { FileCheck2, Info, ScrollText } from "lucide-react";
import type { TaxData, UploadedDoc } from "@/lib/registration/types";
import type { Errors } from "@/lib/registration/validation";
import { Field, SectionTitle, TextInput, Toggle } from "../Field";
import { StepHeader } from "../StepHeader";
import { FileUpload } from "../FileUpload";

export function TaxDetailsStep({
  data,
  setData,
  errors,
}: {
  data: TaxData;
  setData: (updater: (prev: TaxData) => TaxData) => void;
  errors: Errors;
}) {
  const set = <K extends keyof TaxData>(key: K, value: TaxData[K]) =>
    setData((p) => ({ ...p, [key]: value }));

  return (
    <div className="space-y-8">
      <StepHeader
        icon={ScrollText}
        step={3}
        total={5}
        title="Tax Registration"
        description="Tax identifiers let Tappiko generate compliant invoices and enable input tax credit for buyers."
      />

      <Toggle
        label="GST registered"
        description="Turn off if your business is not registered under GST."
        checked={data.gstRegistered}
        onChange={(v) => set("gstRegistered", v)}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {data.gstRegistered ? (
          <Field label="GST Number" required error={errors["gstNumber"]} hint="15-character GSTIN, e.g. 27AABCU9603R1ZM.">
            <TextInput
              value={data.gstNumber}
              invalid={!!errors["gstNumber"]}
              onChange={(e) => set("gstNumber", e.target.value.toUpperCase())}
              placeholder="27AABCU9603R1ZM"
              maxLength={15}
            />
          </Field>
        ) : null}
        <Field label="PAN Number" required error={errors["panNumber"]} hint="10-character PAN, e.g. ABCDE1234F.">
          <TextInput
            value={data.panNumber}
            invalid={!!errors["panNumber"]}
            onChange={(e) => set("panNumber", e.target.value.toUpperCase())}
            placeholder="ABCDE1234F"
            maxLength={10}
          />
        </Field>
        <Field label="Legal Business Name" required error={errors["legalBusinessName"]} hint="Must match your PAN / GST record exactly.">
          <TextInput
            value={data.legalBusinessName}
            invalid={!!errors["legalBusinessName"]}
            onChange={(e) => set("legalBusinessName", e.target.value)}
            placeholder="Nordica Interiors Private Limited"
          />
        </Field>
        <Field label="Trade Name" hint="Optional name printed on GST records.">
          <TextInput
            value={data.tradeName}
            onChange={(e) => set("tradeName", e.target.value)}
            placeholder="Nordica Studio"
          />
        </Field>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<FileCheck2 className="h-4 w-4" />}
          title="Compliance documents"
          hint="GST certificate, PAN card, incorporation certificate or trade licence."
        />
        <FileUpload
          documents={data.documents}
          onChange={(updater: (prev: UploadedDoc[]) => UploadedDoc[]) =>
            setData((p) => ({ ...p, documents: updater(p.documents) }))
          }
        />
        <p className="flex items-start gap-2 rounded-xl border border-border bg-surface/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          Documents you submit may be reviewed by the Tappiko compliance team. Uploading a document
          does not mean it has been verified — you'll see the status change once review is complete.
        </p>
      </div>
    </div>
  );
}
