import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { lazy, Suspense, useDeferredValue, useMemo, useState } from "react";
import { PublicShell } from "@/components/PublicShell";
import { ReportArea } from "@/components/calculators/ReportArea";
import { CheckField, NumField, ResultRow, useMoneyFormat } from "@/components/calculators/bits";
import { calculateFitrana } from "@/lib/calculators/fitrana";
import { calcCopy } from "@/lib/calculators/copy";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { useSettings } from "@/lib/settings";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
const title = "Fitrana Calculator — Hanafi Sadaqat al-Fitr | Zakat Calculator Hanafi";
const description =
  "Free Fitrana calculator based on Hanafi fiqh: half a sa' of wheat per person. Work out Sadaqat al-Fitr for your whole household in seconds, in English or Urdu.";

const EduBlock = lazy(() =>
  import("@/components/calculators/bits").then((m) => ({ default: m.EduBlock })),
);

export const Route = createFileRoute("/fitrana-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/fitrana-calculator` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/fitrana-calculator"),
        scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Fitrana Calculator (Hanafi)",
          url: `${SITE}/fitrana-calculator`,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          inLanguage: ["en", "ur"],
          description,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Fitrana Calculator", item: `${SITE}/fitrana-calculator` },
          ],
        }),
      },
    ],
  }),
  component: FitranaPage,
});

function FitranaPage() {
  const { lang } = useLangPref();
  const c = calcCopy[lang];
  const { data: settings } = useSettings();
  const symbol = settings?.currency_symbol ?? "PKR";
  const money = useMoneyFormat(lang, symbol);

  const [people, setPeople] = useState(1);
  const [useFixed, setUseFixed] = useState(false);
  const [fixedInput, setFixedInput] = useState<number | null>(null);
  const fixed = fixedInput ?? Number(settings?.fitrana_amount_per_person ?? 0);
  const wheatKg = Number(settings?.fitrana_wheat_kg ?? 2.045);
  const wheatPriceDefault = Number(settings?.fitrana_wheat_price_per_kg ?? 150);
  const [wheatPrice, setWheatPrice] = useState<number | null>(null);

  const price = wheatPrice ?? wheatPriceDefault;

  const deferredPeople = useDeferredValue(people);
  const deferredPrice = useDeferredValue(price);
  const deferredFixed = useDeferredValue(fixed);
  const deferredUseFixed = useDeferredValue(useFixed);

  const result = useMemo(
    () =>
      calculateFitrana({
        people: deferredPeople,
        wheatKgPerPerson: wheatKg,
        wheatPricePerKg: deferredPrice,
        fixedPerPerson: deferredFixed,
        useFixed: deferredUseFixed,
      }),
    [deferredPeople, wheatKg, deferredPrice, deferredFixed, deferredUseFixed],
  );

  const invalid = lang === "ur" ? "درست عدد درج کریں" : "Enter a valid number";

  return (
    <PublicShell>
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          {lang === "ur" ? "ہوم" : "Home"}
        </Link>
        <span className="opacity-60">/</span>
        <span className="font-medium text-foreground">{c.fitranaTitle}</span>
      </nav>
      <h1 className="text-2xl font-semibold text-foreground">{c.fitranaTitle}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{c.fitranaIntro}</p>

      <div className="mt-6 space-y-4 rounded-2xl border bg-card p-4 shadow-soft sm:p-6">
        <NumField
          id="fitr-people"
          label={c.people}
          hint={c.peopleHint}
          value={people}
          onChange={setPeople}
          integer
          min={0}
          invalidText={invalid}
        />
        <CheckField
          id="fitr-fixed"
          label={c.useAnnounced}
          checked={useFixed}
          onChange={setUseFixed}
        />
        {useFixed ? (
          <NumField
            id="fitr-amount"
            label={`${c.announcedAmount} (${symbol})`}
            value={fixed}
            onChange={setFixedInput}
            invalidText={invalid}
          />
        ) : (
          <NumField
            id="fitr-wheat-price"
            label={`${c.wheatPrice} (${symbol})`}
            hint={`${c.wheatKg}: ${wheatKg}`}
            value={price}
            onChange={setWheatPrice}
            invalidText={invalid}
          />
        )}
      </div>

      <ReportArea ur={lang === "ur"} title={c.fitranaTitle} filename="fitrana" shareText={`${c.totalDue}: ${money(result.total)}`}>
      <section className="mt-6 rounded-2xl border bg-card p-4 shadow-soft sm:p-6" aria-live="polite">
        <h2 className="mb-2 text-base font-semibold text-foreground">{c.result}</h2>
        <ResultRow label={c.people} value={result.people} />
        {deferredUseFixed ? (
          <ResultRow label={c.announcedAmount} value={money(deferredFixed)} />
        ) : (
          <>
            <ResultRow label={c.wheatKg} value={`${wheatKg} kg`} />
            <ResultRow label={`${c.wheatPrice} (${symbol})`} value={money(deferredPrice)} />
          </>
        )}
        <ResultRow label={c.perPerson} value={money(result.perPerson)} />
        {!useFixed && (
          <ResultRow label={c.totalWheat} value={`${result.totalWheatKg.toFixed(3)} kg`} />
        )}
        <ResultRow label={c.totalDue} value={money(result.total)} strong />
        <p className="mt-3 text-xs text-muted-foreground">{c.currencyNote}</p>
      </section>
      </ReportArea>

      <div className="mt-6">
        <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-muted/20" />}>
          <EduBlock
            ruling={c.fitranaRuling}
            mistakes={c.fitranaMistakes}
            evidence={c.fitranaEvidence}
            labels={{ ruling: c.ruling, mistakes: c.mistakes, evidence: c.evidence }}
          />
        </Suspense>
      </div>
    </PublicShell>
  );
}
