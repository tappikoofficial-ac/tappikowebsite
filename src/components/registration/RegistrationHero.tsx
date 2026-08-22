import { ChevronDown, LayoutGrid, TrendingUp, Users } from "lucide-react";
import heroImage from "@/assets/hero-showroom.jpg";

const benefits = [
  { icon: Users, title: "Reach new customers", copy: "Architects, designers and contractors sourcing daily." },
  { icon: LayoutGrid, title: "Manage your products", copy: "Catalogues, pricing tiers and stock in one place." },
  { icon: TrendingUp, title: "Grow your business", copy: "Qualified enquiries and repeat wholesale orders." },
];

/** Swap `heroImage` for a Tappiko-owned asset or CDN URL when available. */
export function RegistrationHero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={heroImage}
        alt="Modern architectural material and furniture showroom interior"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-overlay absolute inset-0" aria-hidden />
      <div className="relative mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-primary-foreground uppercase backdrop-blur">
            Tappiko for Vendors
          </span>
          <h1 className="font-display mt-6 text-4xl leading-[1.05] font-semibold text-primary-foreground sm:text-5xl lg:text-6xl">
            Partner with Tappiko
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
            Join Tappiko and connect your business with customers, architects, designers, and
            professionals looking for quality products.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/8 p-4 backdrop-blur-sm transition-colors hover:bg-primary-foreground/12"
              >
                <b.icon className="h-5 w-5 text-primary-foreground" />
                <p className="mt-3 text-sm font-bold text-primary-foreground">{b.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-primary-foreground/70">{b.copy}</p>
              </div>
            ))}
          </div>

          <a
            href="#onboarding"
            className="mt-12 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-primary-foreground/80 uppercase transition-opacity hover:opacity-100"
          >
            Start registration
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
