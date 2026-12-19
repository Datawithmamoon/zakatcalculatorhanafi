import { createFileRoute } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { Route as BaseRoute } from "../index";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "زکوٰۃ کیلکولیٹر حنفی — اسلامی مالیاتی اور وراثت کیلکولیٹرز";
const description = "مفت حنفی اسلامی کیلکولیٹرز: سونے چاندی کی تازہ قیمتوں کے ساتھ زکوٰۃ، فطرانہ، عشر، حقِ مہر اور وراثت کا حساب اردو میں۔";
const Page = (BaseRoute as unknown as { options: { component: ComponentType } }).options
  .component;

export const Route = createFileRoute("/ur")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/", true),
  }),
  component: Page,
});
