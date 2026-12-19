import { createFileRoute } from "@tanstack/react-router";
import { FaqPageContent } from "../faq";
import { getPublicFaqs, type PublicFaq } from "@/lib/public-content.functions";
import { alternateLinks, SITE } from "@/lib/seo";

const title = "زکوٰۃ کے عام سوالات — فقہ حنفی";
const description = "زکوٰۃ کے بارے میں عام سوالات کے جوابات فقہ حنفی کے مطابق اردو میں۔";

export const Route = createFileRoute("/ur/faq")({
  loader: async () => ({ faqs: await getPublicFaqs() }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ur/faq` },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ur_PK" },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/faq", true),
  }),
  component: function UrduFaqPage() {
    const { faqs } = Route.useLoaderData() as { faqs: PublicFaq[] };
    return <FaqPageContent faqs={faqs} />;
  },
});
