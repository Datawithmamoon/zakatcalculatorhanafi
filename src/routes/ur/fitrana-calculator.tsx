import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../fitrana-calculator";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "فطرانہ کیلکولیٹر — صدقۃ الفطر کا حساب";
const description = "اپنے اور زیرِ کفالت افراد کا صدقۃ الفطر حنفی مقدار نصف صاع گندم فی کس کے حساب سے اردو میں معلوم کریں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur/fitrana-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/fitrana-calculator` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/fitrana-calculator", true),
  }),
  component: Page,
});
