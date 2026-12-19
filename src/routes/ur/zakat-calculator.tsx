import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../zakat-calculator";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "زکوٰۃ کیلکولیٹر پاکستان — حنفی زکوٰۃ کا آن لائن حساب";
const description = "فقہ حنفی کے مطابق سونے، چاندی، نقدی، کاروباری مال اور نصاب پر زکوٰۃ کا حساب تازہ قیمتوں کے ساتھ اردو میں کریں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur/zakat-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/zakat-calculator` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/zakat-calculator", true),
  }),
  component: Page,
});
