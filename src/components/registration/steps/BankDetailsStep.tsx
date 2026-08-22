import { Landmark, Lock, Wallet } from "lucide-react";
import type { BankData } from "@/lib/registration/types";
import type { Errors } from "@/lib/registration/validation";
import { Field, SectionTitle, SelectInput, TextInput, Toggle } from "../Field";
import { StepHeader } from "../StepHeader";
import { VerificationStatus } from "../VerificationStatus";

export function BankDetailsStep({
  data,
  setData,
  errors,
}: {
  data: BankData;
  setData: (updater: (prev: BankData) => BankData) => void;
  errors: Errors;
}) {
  const set = <K extends keyof BankData>(key: K, value: BankData[K]) =>
    setData((p) => ({ ...p, [key]: value }));

  const submitted = Boolean(data.accountNumber && data.ifsc && data.accountHolderName);

  return (
    <div className="space-y-8">
      <StepHeader
        icon={Landmark}
        step={5}
        total={5}
        title="Bank Account Details"
        description="Settlements for every Tappiko order are paid into this account once verification completes."
      />

      <p className="flex items-start gap-2 rounded-xl border border-border bg-surface/70 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        Banking information is encrypted at rest and is only visible to Tappiko's finance
        verification team. It is never shared with buyers.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Account Holder Name" required error={errors["accountHolderName"]} hint="Must match the name on your bank records.">
          <TextInput
            value={data.accountHolderName}
            invalid={!!errors["accountHolderName"]}
            onChange={(e) => set("accountHolderName", e.target.value)}
            placeholder="Nordica Interiors Private Limited"
          />
        </Field>
        <Field label="Account Number" required error={errors["accountNumber"]}>
          <TextInput
            value={data.accountNumber}
            invalid={!!errors["accountNumber"]}
            onChange={(e) => set("accountNumber", e.target.value.replace(/\D/g, ""))}
            placeholder="502100034567891"
            inputMode="numeric"
          />
        </Field>
        <Field label="IFSC Code" required error={errors["ifsc"]} hint="11-character code, e.g. HDFC0001234.">
          <TextInput
            value={data.ifsc}
            invalid={!!errors["ifsc"]}
            onChange={(e) => set("ifsc", e.target.value.toUpperCase())}
            placeholder="HDFC0001234"
            maxLength={11}
          />
        </Field>
        <Field label="Bank Name" required error={errors["bankName"]}>
          <TextInput
            value={data.bankName}
            invalid={!!errors["bankName"]}
            onChange={(e) => set("bankName", e.target.value)}
            placeholder="HDFC Bank"
          />
        </Field>
        <Field label="Branch" required error={errors["branch"]} className="sm:col-span-2">
          <TextInput
            value={data.branch}
            invalid={!!errors["branch"]}
            onChange={(e) => set("branch", e.target.value)}
            placeholder="Bandra West, Mumbai"
          />
        </Field>
      </div>

      <div className="space-y-5">
        <SectionTitle
          icon={<Wallet className="h-4 w-4" />}
          title="Trade & payment terms"
          hint="These defaults apply to new buyers unless you override them per order."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Payment Method">
            <SelectInput
              value={data.paymentMethod}
              onChange={(e) => set("paymentMethod", e.target.value)}
            >
              <option>Bank Transfer (NEFT / RTGS)</option>
              <option>UPI</option>
              <option>Cheque</option>
              <option>Letter of Credit</option>
            </SelectInput>
          </Field>
          <Field label="Currency">
            <SelectInput value={data.currency} onChange={(e) => set("currency", e.target.value)}>
              <option value="INR">INR — Indian Rupee</option>
              <option value="USD">USD — US Dollar</option>
              <option value="AED">AED — UAE Dirham</option>
              <option value="EUR">EUR — Euro</option>
            </SelectInput>
          </Field>
          <Field label="Credit Days" hint="Payment window offered to verified buyers.">
            <TextInput
              value={data.creditDays}
              inputMode="numeric"
              onChange={(e) => set("creditDays", e.target.value.replace(/\D/g, ""))}
              placeholder="30"
            />
          </Field>
          <Field label="Minimum Order Value" hint="Leave blank if you accept any order size.">
            <TextInput
              value={data.minOrderValue}
              inputMode="numeric"
              onChange={(e) => set("minOrderValue", e.target.value.replace(/\D/g, ""))}
              placeholder="25000"
            />
          </Field>
        </div>
        <Toggle
          label="Tax inclusive pricing"
          description="Prices you publish already include applicable taxes."
          checked={data.taxInclusivePricing}
          onChange={(v) => set("taxInclusivePricing", v)}
        />
      </div>

      <VerificationStatus
        title="Bank account verification"
        submitted={submitted}
        state={data.verification}
      />
    </div>
  );
}
