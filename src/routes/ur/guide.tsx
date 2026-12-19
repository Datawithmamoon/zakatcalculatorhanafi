import { createFileRoute } from "@tanstack/react-router";
import { GuidePageContent } from "../guide";
import { getPublicEdu, type PublicEdu } from "@/lib/public-content.functions";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "زکوٰۃ رہنمائی — فقہ حنفی کے احکام";
const description = "نصاب، حول، سونا چاندی، نقدی اور کاروباری مال پر زکوٰۃ کے حنفی احکام اردو میں۔";

export const Route = createFileRoute("/ur/guide")({
  loader: async () => ({ items: await getPublicEdu() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/guide` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/guide", true),
  }),
  component: function UrduGuidePage() {
    const { items } = Route.useLoaderData() as { items: PublicEdu[] };
    return <GuidePageContent items={items} />;
  },
});
