import { ArrowRight } from "lucide-react";
import { TappikoLogo } from "./Logo";

export function RegistrationHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-4">
          <TappikoLogo />
          <span className="hidden h-6 w-px bg-border md:block" />
          <span className="hidden truncate text-sm font-semibold text-muted-foreground md:block">
            Vendor Registration
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:block">
            Already have an account?
          </span>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-all hover:border-primary/40 hover:bg-accent hover:text-accent-foreground focus-visible:ring-4 focus-visible:ring-ring/20 focus-visible:outline-none"
          >
            Sign In
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
