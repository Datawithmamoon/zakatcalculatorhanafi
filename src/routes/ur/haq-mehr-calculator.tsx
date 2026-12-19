import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../haq-mehr-calculator";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "حقِ مہر کیلکولیٹر — چاندی کی تازہ قیمت پر حساب";
const description = "کم از کم حقِ مہر اور طے شدہ چاندی کی مقدار کی موجودہ مالیت فقہ حنفی کے مطابق اردو میں معلوم کریں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur/haq-mehr-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/haq-mehr-calculator` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/haq-mehr-calculator", true),
  }),
  component: Page,
});
