import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  className,
  children,
}: {
  label: string;
  htmlFor?: string | undefined;
  hint?: string | undefined;
  error?: string | undefined;
  required?: boolean | undefined;
  className?: string | undefined;
  children: ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-1 text-sm font-semibold text-foreground"
      >
        {label}
        {required ? <span className="text-destructive">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-destructive">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

const baseControl =
  "w-full rounded-xl border bg-card px-3.5 py-2.5 text-sm text-foreground shadow-xs outline-none transition-all placeholder:text-muted-foreground/70 focus:border-ring focus:ring-4 focus:ring-ring/12 disabled:opacity-60";

export function TextInput({
  invalid,
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean | undefined }) {
  return (
    <input
      {...props}
      className={cn(baseControl, invalid ? "border-destructive" : "border-input", className)}
    />
  );
}

export function TextArea({
  invalid,
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean | undefined }) {
  return (
    <textarea
      {...props}
      className={cn(
        baseControl,
        "min-h-24 resize-y",
        invalid ? "border-destructive" : "border-input",
        className,
      )}
    />
  );
}

export function SelectInput({
  invalid,
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean | undefined }) {
  return (
    <select
      {...props}
      className={cn(
        baseControl,
        "appearance-none bg-[length:1rem] pr-9",
        invalid ? "border-destructive" : "border-input",
        className,
      )}
    >
      {children}
    </select>
  );
}

export function Checkbox({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string | undefined;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface/60 p-4 transition-colors hover:bg-surface">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4.5 w-4.5 shrink-0 accent-[var(--primary)]"
      />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-foreground">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-xs text-muted-foreground">{description}</span>
        ) : null}
      </span>
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string | undefined;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-border bg-surface/60 p-4">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {description ? (
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors focus-visible:ring-4 focus-visible:ring-ring/20 focus-visible:outline-none",
          checked ? "border-primary bg-primary" : "border-input bg-surface-strong",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4.5 w-4.5 rounded-full bg-card shadow-sm transition-all",
            checked ? "left-6" : "left-0.5",
          )}
        />
      </button>
    </div>
  );
}

export function SectionTitle({ icon, title, hint }: { icon: ReactNode; title: string; hint?: string | undefined }) {
  return (
    <div className="flex items-start gap-3 border-b border-border pb-4">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-sm font-bold tracking-wide text-foreground uppercase">{title}</h3>
        {hint ? <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p> : null}
      </div>
    </div>
  );
}
