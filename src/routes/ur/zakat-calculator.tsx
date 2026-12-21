import { createFileRoute } from "@tanstack/react-router";
import { Route as BaseRoute } from "../zakat-calculator";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "زکوٰۃ کیلکیولیٹر پاکستان — نصاب اور تازہ سونا چاندی ریٹ | زکوٰۃ کیلکیولیٹر حنفی";
const description = "پاکستان کے لیے مرحلہ وار حنفی زکوٰۃ کا حساب: تازہ سونا چاندی ریٹ، نصاب، نقدی، کاروباری مال اور قرض، پی ڈی ایف رسید کے ساتھ اردو میں۔";
const Page = BaseRoute.options.component!;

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
    links: alternateLinks("/zakat-calculator", true),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "زکوٰۃ کیلکیولیٹر حنفی",
          url: `${SITE}/ur/zakat-calculator`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          inLanguage: "ur",
          description,
          offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "ہوم", item: `${SITE}/ur` },
            { "@type": "ListItem", position: 2, name: "زکوٰۃ کیلکیولیٹر", item: `${SITE}/ur/zakat-calculator` },
          ],
        }),
      },
    ],
  }),
  component: Page,
});
