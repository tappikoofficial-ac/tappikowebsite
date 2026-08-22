import { createFileRoute } from "@tanstack/react-router";
import { RegistrationLayout } from "@/components/registration/RegistrationLayout";

const title = "Vendor Registration | Tappiko B2B Marketplace";
const description =
  "Register your manufacturing or wholesale business on Tappiko and reach architects, designers and professional buyers sourcing quality products.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <RegistrationLayout />;
}
