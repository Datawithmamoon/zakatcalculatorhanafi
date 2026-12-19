import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { lazy, Suspense, useDeferredValue, useMemo, useState } from "react";
import { PublicShell } from "@/components/PublicShell";
import { ReportArea } from "@/components/calculators/ReportArea";
import { NumField, ResultRow, useMoneyFormat } from "@/components/calculators/bits";
import { calculateUshr, type IrrigationType } from "@/lib/calculators/ushr";
import { calcCopy } from "@/lib/calculators/copy";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { useSettings } from "@/lib/settings";
import { Label } from "@/components/ui/label";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
const title = "Ushr Calculator — Hanafi Agricultural Zakat | Zakat Calculator Hanafi";
const description =
  "Free Ushr calculator on Hanafi fiqh: 10% on rain-fed land and 5% on irrigated land, due at harvest with no Nisab or Hawl. Calculate agricultural Zakat in English or Urdu.";

const EduBlock = lazy(() =>
  import("@/components/calculators/bits").then((m) => ({ default: m.EduBlock })),
);

export const Route = createFileRoute("/ushr-calculator")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/ushr-calculator` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/ushr-calculator"),
        scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Ushr Calculator (Hanafi)",
          url: `${SITE}/ushr-calculator`,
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
            { "@type": "ListItem", position: 2, name: "Ushr Calculator", item: `${SITE}/ushr-calculator` },
          ],
        }),
      },
    ],
  }),
  component: UshrPage,
});

function UshrPage() {
  const { lang } = useLangPref();
  const c = calcCopy[lang];
  const { data: settings } = useSettings();
  const symbol = settings?.currency_symbol ?? "PKR";
  const money = useMoneyFormat(lang, symbol);

  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [irrigation, setIrrigation] = useState<IrrigationType>("rain");

  const rateRain = Number(settings?.ushr_rate_rain ?? 0.1);
  const rateIrrigated = Number(settings?.ushr_rate_irrigated ?? 0.05);

  const deferredQuantity = useDeferredValue(quantity);
  const deferredPrice = useDeferredValue(price);
  const deferredIrrigation = useDeferredValue(irrigation);

  const result = useMemo(
    () =>
      calculateUshr({
        quantity: deferredQuantity,
        pricePerUnit: deferredPrice,
        irrigation: deferredIrrigation,
        rateRain,
        rateIrrigated,
      }),
    [deferredQuantity, deferredPrice, deferredIrrigation, rateRain, rateIrrigated],
  );

  const invalid = lang === "ur" ? "درست عدد درج کریں" : "Enter a valid number";

  return (
    <PublicShell>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          {lang === "ur" ? "ہوم" : "Home"}
        </Link>
        <span className="opacity-60">/</span>
        <span className="font-medium text-foreground">{c.ushrTitle}</span>
      </nav>
      <h1 className="text-2xl font-semibold text-foreground">{c.ushrTitle}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{c.ushrIntro}</p>

      <div className="mt-6 space-y-4 rounded-2xl border bg-card p-4 shadow-soft sm:p-6">
        <NumField
          id="ushr-qty"
          label={c.quantity}
          hint={c.quantityHint}
          value={quantity}
          onChange={setQuantity}
          invalidText={invalid}
        />
        <NumField
          id="ushr-price"
          label={`${c.pricePerUnit} (${symbol})`}
          value={price}
          onChange={setPrice}
          invalidText={invalid}
        />
        <fieldset className="space-y-2">
          <Label asChild>
            <legend>{c.irrigation}</legend>
          </Label>
          {(
            [
              ["rain", c.rain],
              ["irrigated", c.irrigated],
            ] as Array<[IrrigationType, string]>
          ).map(([key, label]) => (
            <label
              key={key}
              className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-4 py-2 text-sm ${
                irrigation === key ? "border-primary bg-primary/5" : "bg-card"
              }`}
            >
              <input
                type="radio"
                name="irrigation"
                value={key}
                checked={irrigation === key}
                onChange={() => setIrrigation(key)}
                className="size-5 accent-[var(--color-primary)]"
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
      </div>

      <ReportArea ur={lang === "ur"} title={c.ushrTitle} filename="ushr" shareText={`${c.ushrDue}: ${money(result.ushrValue)}`}>
      <section className="mt-6 rounded-2xl border bg-card p-4 shadow-soft sm:p-6" aria-live="polite">
        <h2 className="mb-2 text-base font-semibold text-foreground">{c.result}</h2>
        <ResultRow
          label={c.quantity}
          value={deferredQuantity.toLocaleString(lang === "ur" ? "ur-PK" : "en-PK", {
            maximumFractionDigits: 3,
          })}
        />
        <ResultRow label={`${c.pricePerUnit} (${symbol})`} value={money(deferredPrice)} />
        <ResultRow label={c.irrigation} value={deferredIrrigation === "rain" ? c.rain : c.irrigated} />
        <ResultRow label={c.rateLabel} value={`${(result.rate * 100).toFixed(2)}%`} />
        <ResultRow label={c.grossValue} value={money(result.grossValue)} />
        <ResultRow
          label={c.produceDue}
          value={result.produceDue.toLocaleString(lang === "ur" ? "ur-PK" : "en-PK", {
            maximumFractionDigits: 3,
          })}
        />
        <ResultRow label={c.ushrDue} value={money(result.ushrValue)} strong />
        <p className="mt-3 text-xs text-muted-foreground">{c.currencyNote}</p>
      </section>
      </ReportArea>

      <div className="mt-6">
        <Suspense fallback={<div className="h-24 animate-pulse rounded-xl bg-muted/20" />}>
          <EduBlock
            ruling={c.ushrRuling}
            mistakes={c.ushrMistakes}
            evidence={c.ushrEvidence}
            labels={{ ruling: c.ruling, mistakes: c.mistakes, evidence: c.evidence }}
          />
        </Suspense>
      </div>
    </PublicShell>
  );
}
