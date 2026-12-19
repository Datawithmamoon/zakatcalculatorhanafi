import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../inheritance-calculator";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "اسلامی وراثت کیلکولیٹر — فرائض کے مطابق ترکہ تقسیم";
const description = "فقہ حنفی کے مطابق ترکہ ورثاء میں شرعی حصوں کے حساب سے اردو میں تقسیم کریں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur/inheritance-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/inheritance-calculator` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/inheritance-calculator", true),
  }),
  component: Page,
});
