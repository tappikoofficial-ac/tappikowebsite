import { useEffect, useRef, useState } from "react";
import { FileText, RefreshCw, Trash2, UploadCloud } from "lucide-react";
import type { UploadedDoc } from "@/lib/registration/types";
import { VerificationBadge } from "./StatusBadge";
import { ProgressBar } from "./OnboardingProgress";

let idCounter = 0;
const nextId = () => `doc-${Date.now()}-${idCounter++}`;

const sampleTypes = ["GST Certificate", "PAN Card", "Incorporation Certificate", "Trade Licence"];

/** Mock upload area — no file is transmitted anywhere. */
export function FileUpload({
  documents,
  onChange,
  accept = "PDF, JPG or PNG · up to 10 MB",
}: {
  documents: UploadedDoc[];
  onChange: (updater: (prev: UploadedDoc[]) => UploadedDoc[]) => void;
  accept?: string | undefined;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploadingIds, setUploadingIds] = useState<string[]>([]);
  const timers = useRef<ReturnType<typeof setInterval>[]>([]);

  useEffect(() => () => timers.current.forEach(clearInterval), []);

  const startMockUpload = (name: string, sizeLabel: string) => {
    const id = nextId();
    const type = sampleTypes[documents.length % sampleTypes.length] ?? "Compliance document";
    onChange((prev) => [
      ...prev,
      { id, name, type, sizeLabel, progress: 0, status: "PENDING" as const },
    ]);
    setUploadingIds((p) => [...p, id]);
    const timer = setInterval(() => {
      onChange((prev) =>
        prev.map((d) => (d.id === id ? { ...d, progress: Math.min(100, d.progress + 20) } : d)),
      );
    }, 320);
    timers.current.push(timer);
    setTimeout(() => {
      clearInterval(timer);
      onChange((prev) =>
        prev.map((d) => (d.id === id ? { ...d, progress: 100, status: "IN_REVIEW" as const } : d)),
      );
      setUploadingIds((p) => p.filter((x) => x !== id));
    }, 1900);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((f) =>
      startMockUpload(f.name, `${Math.max(1, Math.round(f.size / 1024))} KB`),
    );
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors ${
          dragging ? "border-primary bg-accent" : "border-border bg-surface/60 hover:bg-surface"
        }`}
      >
        <span className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-accent text-accent-foreground">
          <UploadCloud className="h-5 w-5" />
        </span>
        <p className="mt-3 text-sm font-semibold text-foreground">
          Drag & drop documents, or{" "}
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="text-primary underline underline-offset-4 hover:brightness-110"
          >
            browse files
          </button>
        </p>
        <p className="mt-1 text-xs text-muted-foreground">{accept}</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <button
          type="button"
          onClick={() => startMockUpload("gst-certificate.pdf", "482 KB")}
          className="mt-4 text-xs font-semibold text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary"
        >
          Add a sample document
        </button>
      </div>

      {documents.length > 0 ? (
        <ul className="space-y-3">
          {documents.map((doc) => {
            const uploading = uploadingIds.includes(doc.id);
            return (
              <li
                key={doc.id}
                className="rounded-2xl border border-border bg-card p-4 shadow-xs transition-shadow hover:shadow-card"
              >
                <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-primary">
                    <FileText className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{doc.name}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {doc.type} · {doc.sizeLabel}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <VerificationBadge state={doc.status} />
                    <button
                      type="button"
                      aria-label={`Replace ${doc.name}`}
                      onClick={() => inputRef.current?.click()}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove ${doc.name}`}
                      onClick={() => onChange((prev) => prev.filter((d) => d.id !== doc.id))}
                      className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                {uploading || doc.progress < 100 ? (
                  <div className="mt-3">
                    <ProgressBar value={doc.progress} />
                    <p className="mt-1.5 text-[11px] font-medium text-muted-foreground">
                      Uploading… {doc.progress}%
                    </p>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
