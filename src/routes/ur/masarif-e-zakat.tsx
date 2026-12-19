import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../masarif-e-zakat";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "مصارفِ زکوٰۃ چیکر — کس کو زکوٰۃ دی جا سکتی ہے؟";
const description = "فقہ حنفی کے مطابق جانیں کہ کسی شخص کو زکوٰۃ دینا جائز ہے یا نہیں، اردو میں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur/masarif-e-zakat")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/masarif-e-zakat` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/masarif-e-zakat", true),
  }),
  component: Page,
});
