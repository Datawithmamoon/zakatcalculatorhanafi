import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { ArrowRight, HandCoins, Coins, Scale, Sprout, Users, Wheat } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HomeSeoContent } from "@/components/home/HomeSeoContent";
import { homeCopy } from "@/lib/zakat/i18n";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { LiveRatesTicker } from "@/components/home/LiveRatesTicker";
import { InstallAppButton } from "@/components/home/InstallAppButton";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
const title = "Hanafi Islamic Calculators – Zakat, Fitrana, Ushr & Inheritance";
const description =
  "Choose a free Hanafi calculator for Zakat, Fitrana, Ushr, Haq Mehr, Zakat eligibility, and Quranic inheritance (Faraid), in English and Urdu.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/` },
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
    links: alternateLinks("/"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Islamic Calculators",
          url: `${SITE}/`,
          description,
          inLanguage: ["en", "ur"],
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Zakat Calculator Hanafi",
                url: `${SITE}/zakat-calculator`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Haq Mehr Calculator",
                url: `${SITE}/haq-mehr-calculator`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Fitrana Calculator",
                url: `${SITE}/fitrana-calculator`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: "Ushr Calculator",
                url: `${SITE}/ushr-calculator`,
              },
              {
                "@type": "ListItem",
                position: 5,
                name: "Inheritance Calculator",
                url: `${SITE}/inheritance-calculator`,
              },
              {
                "@type": "ListItem",
                position: 6,
                name: "Zakat Eligibility Checker",
                url: `${SITE}/masarif-e-zakat`,
              },
            ],
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const { lang } = useLangPref();
  const c = homeCopy[lang];

  return (
    <PublicShell>
      <section className="py-5 text-center sm:py-8">
        <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:text-sm">
          {c.eyebrow}
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
          {lang === "ur" 
            ? "زکوٰۃ کیلکیولیٹر حنفی — اسلامی مالیاتی اور وراثت کیلکیولیٹرز" 
            : "Zakat Calculator Hanafi – Islamic Finance & Inheritance Calculators"}
        </h1>
        <p className="mt-2 text-base font-semibold text-primary sm:text-lg">
          {lang === "ur" ? "فقہ حنفی کے اسلامی کیلکیولیٹرز" : "Hanafi Islamic Calculators"}
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {c.intro}
        </p>
      </section>

      <LiveRatesTicker lang={lang} />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Card className="glass-card flex h-full flex-col border-primary/30">
          <CardHeader>
            <span className="gradient-emerald mb-3 flex size-12 items-center justify-center rounded-xl text-primary-foreground">
              <Coins className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-xl">{c.zakatTitle}</CardTitle>
            <CardDescription className="leading-relaxed">{c.zakatDescription}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild className="min-h-11 w-full">
              <Link to="/zakat-calculator">
                {c.zakatAction}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="glass-card flex h-full flex-col border-gold/50">
          <CardHeader>
            <span className="gradient-gold mb-3 flex size-12 items-center justify-center rounded-xl text-gold-foreground">
              <Scale className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-xl">{c.mehrTitle}</CardTitle>
            <CardDescription className="leading-relaxed">{c.mehrDescription}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild variant="outline" className="min-h-11 w-full border-gold/60">
              <Link to="/haq-mehr-calculator">
                {c.mehrAction}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="glass-card flex h-full flex-col border-primary/25">
          <CardHeader>
            <span className="gradient-emerald mb-3 flex size-12 items-center justify-center rounded-xl text-primary-foreground">
              <Wheat className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-lg">{c.fitranaTitle}</CardTitle>
            <CardDescription className="leading-relaxed">{c.fitranaDescription}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild variant="outline" className="min-h-11 w-full">
              <Link to="/fitrana-calculator">
                {c.fitranaAction}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="glass-card flex h-full flex-col border-primary/25">
          <CardHeader>
            <span className="gradient-emerald mb-3 flex size-12 items-center justify-center rounded-xl text-primary-foreground">
              <Sprout className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-lg">{c.ushrTitle}</CardTitle>
            <CardDescription className="leading-relaxed">{c.ushrDescription}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild variant="outline" className="min-h-11 w-full">
              <Link to="/ushr-calculator">
                {c.ushrAction}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="glass-card flex h-full flex-col border-primary/25">
          <CardHeader>
            <span className="gradient-emerald mb-3 flex size-12 items-center justify-center rounded-xl text-primary-foreground">
              <Users className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-lg">{c.inheritanceTitle}</CardTitle>
            <CardDescription className="leading-relaxed">{c.inheritanceDescription}</CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild variant="outline" className="min-h-11 w-full">
              <Link to="/inheritance-calculator">
                {c.inheritanceAction}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="glass-card flex h-full flex-col border-gold/50">
          <CardHeader>
            <span className="gradient-gold mb-3 flex size-12 items-center justify-center rounded-xl text-gold-foreground">
              <HandCoins className="size-6" aria-hidden />
            </span>
            <CardTitle className="text-lg">{lang === "ur" ? "مصارفِ زکوٰۃ چیکر" : "Zakat Eligibility Checker"}</CardTitle>
            <CardDescription className="leading-relaxed">
              {lang === "ur" ? "چند سوالات کے جواب دیں اور جانیں کہ کسی شخص کو زکوٰۃ دینا جائز ہے یا نہیں (فقہ حنفی)۔" : "Answer a few questions to check whether a person may receive your Zakat (Hanafi)."}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1" />
          <CardFooter>
            <Button asChild variant="outline" className="min-h-11 w-full border-gold/60">
              <Link to="/masarif-e-zakat">
                {lang === "ur" ? "چیک کریں" : "Check eligibility"}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <InstallAppButton lang={lang} />
      {/* جامع ریسرچ پیپر اور فقہی مواد */}
      <HomeSeoContent lang={lang} />
    </PublicShell>
  );
}

