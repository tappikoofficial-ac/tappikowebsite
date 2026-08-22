import { TappikoLogo } from "./Logo";

const columns = [
  {
    title: "For Vendors",
    links: ["Become a vendor", "Vendor onboarding", "Seller policies", "Pricing & commissions"],
  },
  {
    title: "For Customers",
    links: ["Browse catalogue", "Architects & designers", "Bulk enquiries", "Project sourcing"],
  },
  { title: "Company", links: ["About Tappiko", "Careers", "Press", "Partners"] },
  { title: "Support", links: ["Help centre", "Contact", "Shipping & returns", "Report an issue"] },
];

export function RegistrationFooter() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))]">
          <div className="max-w-sm">
            <TappikoLogo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Tappiko is a B2B marketplace connecting manufacturers and wholesalers of
              architectural, interior, furniture, lighting and building materials with
              professionals sourcing at scale.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold tracking-[0.14em] text-foreground uppercase">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Tappiko Technologies. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {["Terms & Conditions", "Privacy Policy", "Contact"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
