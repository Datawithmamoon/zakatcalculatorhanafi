import { createFileRoute } from "@tanstack/react-router";
import { Route as BaseRoute } from "../index";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "اسلامی کیلکیولیٹرز — زکوٰۃ، فطرانہ، عشر، حقِ مہر و وراثت | زکوٰۃ کیلکیولیٹر حنفی";
const description = "اپنا مفت حنفی کیلکیولیٹر منتخب کریں: زکوٰۃ، فطرانہ، عشر، حقِ مہر، مصارفِ زکوٰۃ کی جانچ اور وراثت کا حساب اردو میں۔";
const Page = BaseRoute.options.component!;

export const Route = createFileRoute("/ur/")({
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
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:width", content: "2000" },
      { property: "og:image:height", content: "2000" },
      { property: "og:image:alt", content: "زکوٰۃ کیلکیولیٹر حنفی کا لوگو" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
      { name: "twitter:image:alt", content: "زکوٰۃ کیلکیولیٹر حنفی کا لوگو" },
    ],
    links: alternateLinks("/", true),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          url: `${SITE}/ur`,
          description,
          inLanguage: "ur",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "زکوٰۃ کیلکیولیٹر", url: `${SITE}/ur/zakat-calculator` },
              { "@type": "ListItem", position: 2, name: "حقِ مہر کیلکیولیٹر", url: `${SITE}/ur/haq-mehr-calculator` },
              { "@type": "ListItem", position: 3, name: "فطرانہ کیلکیولیٹر", url: `${SITE}/ur/fitrana-calculator` },
              { "@type": "ListItem", position: 4, name: "عشر کیلکیولیٹر", url: `${SITE}/ur/ushr-calculator` },
              { "@type": "ListItem", position: 5, name: "وراثت کیلکیولیٹر", url: `${SITE}/ur/inheritance-calculator` },
              { "@type": "ListItem", position: 6, name: "مصارفِ زکوٰۃ چیکر", url: `${SITE}/ur/masarif-e-zakat` },
            ],
          },
        }),
      },
    ],
  }),
  component: Page,
});
