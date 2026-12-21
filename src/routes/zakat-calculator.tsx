import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { Toaster } from "@/components/ui/sonner";
import { ZakatProvider, useZakat } from "@/components/zakat/context";
import { AppHeader } from "@/components/zakat/AppHeader";
import { Wizard } from "@/components/zakat/Wizard";
import { siteCopy } from "@/lib/zakat/i18n";

const title =
  "Zakat Calculator Pakistan — Hanafi Nisab & Live Gold/Silver Rates";
const description =
  "Step-by-step Hanafi Zakat calculation for Pakistan: live gold and silver rates, Nisab (87.48g gold / 612.36g silver), cash, business assets and debts, with a PDF receipt.";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
export const Route = createFileRoute("/zakat-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Zakat Calculator Hanafi, Pakistan Zakat Calculator, Islamic Zakat Calculator, calculate Zakat online, live gold rate, live silver rate, Zakat Nisab",
      },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: SITE + "/zakat-calculator" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:width", content: "2000" },
      { property: "og:image:height", content: "2000" },
      { property: "og:image:alt", content: "Zakat Calculator Hanafi logo" },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
      { name: "twitter:image:alt", content: "Zakat Calculator Hanafi logo" },
    ],
    links: alternateLinks("/zakat-calculator"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Zakat Calculator Hanafi",
          url: SITE + "/zakat-calculator",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          inLanguage: ["en", "ur"],
          description,
          featureList: [
            "Live gold and silver rates",
            "Hanafi Nisab (87.48g gold / 612.36g silver)",
            "Gold, silver, cash, business and investment assets",
            "PDF and CSV export",
          ],
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" },
            { "@type": "ListItem", position: 2, name: "Zakat Calculator", item: SITE + "/zakat-calculator" },
          ],
        }),
      },
    ],
  }),
  component: Index,
});


function Shell() {
  const { t, lang } = useZakat();
  const c = siteCopy[lang];
  const urdu = lang === "ur";
  return (
    <div className="surface-pattern min-h-screen bg-background">
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8">
                <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Link to="/" className="transition-colors hover:text-primary">
            {lang === "ur" ? "ہوم" : "Home"}
          </Link>
          <span className="opacity-60">/</span>
          <span className="font-medium text-foreground">
            {lang === "ur" ? "زکوٰۃ کیلکیولیٹر" : "Zakat Calculator"}
          </span>
        </nav>
        <h1 className="mb-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
         {lang === "ur" ? "آن لائن زکوٰۃ کیلکیولیٹر (حنفی)" : "Zakat Calculator Hanafi Online"}
        </h1>
        <Wizard />
      </main>
      <footer className="no-print mx-auto max-w-3xl px-4 pb-10 text-center text-xs text-muted-foreground">
        <nav
          aria-label="Footer"
          className="mb-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm"
        >
          <Link
            to={urdu ? "/ur/guide" : "/guide"}
            className="text-primary underline underline-offset-4"
          >
            {urdu ? "زکوٰۃ رہنمائی" : "Zakat guide"}
          </Link>
          <Link
            to={urdu ? "/ur/faq" : "/faq"}
            className="text-primary underline underline-offset-4"
          >
            {urdu ? "سوالات" : "FAQ"}
          </Link>
          <Link to="/privacy" className="text-primary underline underline-offset-4">
            {c.privacy}
          </Link>
          <Link to="/terms" className="text-primary underline underline-offset-4">
            {c.terms}
          </Link>
          <Link to="/disclaimer" className="text-primary underline underline-offset-4">
            {c.disclaimerLink}
          </Link>
        </nav>
        {t.disclaimer}
      </footer>

      <Toaster />
    </div>
  );
}

function Index() {
  return (
    <ZakatProvider>
      <Shell />
    </ZakatProvider>
  );
}
