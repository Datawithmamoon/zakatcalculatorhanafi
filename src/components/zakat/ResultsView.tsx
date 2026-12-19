import { useMemo } from "react";
import {
  RotateCcw,
  Pencil,
  CircleCheckBig,
  Info,
  CircleX,
  FileJson,
  Sheet,
} from "lucide-react";
import { calculateZakat } from "@/lib/zakat/engine";
import { buildPayload, toCsv, fileStamp } from "@/lib/zakat/export";
import { saveBlob } from "@/lib/platform";
import { ReportArea } from "@/components/calculators/ReportArea";

import type { PresetId } from "@/lib/zakat/presets";
import { useZakat } from "./context";
import { ChoiceButton, Money } from "./bits";
import { MoneyInput } from "./bits";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function ResultsView({
  onEdit,
  onReset,
  presetId,
}: {
  onEdit: () => void;
  onReset: () => void;
  presetId?: PresetId;
}) {
  const { t, input, update, settings, config, lang } = useZakat();
  const r = useMemo(() => calculateZakat(input, config), [input, config]);

  const payload = () =>
    buildPayload(input, r, {
      currency: t.currency,
      preset: presetId ?? "custom",
      priceSource: settings?.price_source ?? "manual",
    });

  const withToast = async (fn: () => Promise<unknown>, ok: string) => {
    try {
      await fn();
      toast.success(ok);
    } catch {
      toast.error(lang === "ur" ? "فائل محفوظ نہیں ہو سکی۔" : "Could not save the file.");
    }
  };

  const exportJson = () =>
    withToast(
      () =>
        saveBlob(
          `zakat-${fileStamp()}.json`,
          new Blob([JSON.stringify(payload(), null, 2)], { type: "application/json" }),
        ),
      "JSON",
    );

  const exportCsv = () =>
    withToast(
      () =>
        saveBlob(
          `zakat-${fileStamp()}.csv`,
          new Blob(["\uFEFF", toCsv(payload())], { type: "text/csv;charset=utf-8" }),
        ),
      "CSV",
    );

  const rows: Array<[string, number]> = [
    [t.results.gold ?? "", r.goldValue],
    [t.results.silver ?? "", r.silverValue],
    [t.results.cash ?? "", r.cashTotal],
    [t.results.business ?? "", r.businessTotal],
    [t.results.investments ?? "", r.investmentsTotal],
    [t.results.receivables ?? "", r.receivablesTotal],
  ];

  return (
    <ReportArea
      ur={lang === "ur"}
      title={lang === "ur" ? "زکوٰۃ کا نتیجہ" : "Zakat result"}
      filename="zakat"
      shareText={`${t.results.zakatDue}: ${t.currency} ${Math.round(r.zakatDue).toLocaleString("en-US")}`}
    >
    <div className="space-y-6">
      {input.nisabBasis === "manual" && !(input.manualNisab > 0) && (
        <p className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm font-medium text-destructive" role="alert">
          {lang === "ur"
            ? "دستی نصاب درج نہیں کیا گیا، اس لیے نیچے والا نتیجہ مکمل نہیں ہے۔ براہِ کرم نصاب کی رقم درج کریں۔"
            : "No manual Nisab amount has been entered, so the result below is incomplete. Please enter the Nisab amount."}
        </p>
      )}
      <section
        className={
          "gradient-emerald rounded-2xl p-6 text-primary-foreground shadow-elevated sm:p-8"
        }
      >
        <p className="text-sm opacity-90">
          {!r.hawlCompleted ? t.results.noHawl : r.aboveNisab ? t.results.due : t.results.notDue}
        </p>
        <p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          <Money value={r.zakatDue} />
        </p>
        <p className="mt-2 text-sm opacity-90">
          {r.aboveNisab ? t.results.rate : t.results.notDueWhy}
        </p>
      </section>

      <section className="rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        <h3 className="mb-4 text-lg font-semibold">{t.results.title}</h3>
        <dl className="space-y-2 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 py-1">
              <dt className="text-muted-foreground">{label}</dt>
              <dd>
                <Money value={value} />
              </dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 border-t pt-3 font-medium">
            <dt>{t.results.totalAssets}</dt>
            <dd>
              <Money value={r.totalAssets} />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{t.results.liabilities}</dt>
            <dd className="text-destructive">
              − <Money value={r.liabilitiesTotal} />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-t pt-3 text-base font-semibold">
            <dt>{t.results.netWealth}</dt>
            <dd>
              <Money value={r.netWealth} />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{t.results.nisab}</dt>
            <dd>
              <Money value={r.nisab} />
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-lg bg-accent/60 px-3 py-3 text-base font-semibold text-accent-foreground">
            <dt className="flex items-center gap-2">
              <CircleCheckBig className="size-4" aria-hidden /> {t.results.zakatDue}
            </dt>
            <dd>
              <Money value={r.zakatDue} />
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-muted-foreground">
          {lang === "ur" ? "قیمت کا ماخذ" : "Price source"}: <bdi>{settings?.price_source ?? "manual"}</bdi>
        </p>
      </section>

      {(r.receivablesTotal > 0 || r.receivablesUncertain > 0 || r.receivablesBad > 0) && (
        <section className="print-block rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
          <h3 className="mb-4 text-lg font-semibold">
            {lang === "ur" ? "قرضے جو آپ کو ملنے ہیں" : "Money owed to you"}
          </h3>
          <ul className="space-y-3 text-sm">
            {[
              {
                key: "likely",
                value: r.receivablesTotal,
                included: true,
                label: lang === "ur" ? "قوی قرض (ملنے کی توقع)" : "Strong debt (likely recoverable)",
                reason:
                  lang === "ur"
                    ? "شامل ہے: فقہ حنفی میں دَینِ قوی پر ابھی زکوٰۃ واجب ہے۔"
                    : "Included: in Hanafi fiqh, dayn qawi is zakatable now.",
              },
              {
                key: "uncertain",
                value: r.receivablesUncertain,
                included: false,
                label: lang === "ur" ? "مشکوک / کمزور قرض" : "Uncertain / weak debt",
                reason:
                  lang === "ur"
                    ? "خارج ہے: وصول ہونے کے بعد اُسی سال شمار کیا جائے گا۔"
                    : "Excluded: counted in the year it is actually received.",
              },
              {
                key: "bad",
                value: r.receivablesBad,
                included: false,
                label: lang === "ur" ? "ڈوبا ہوا قرض" : "Bad debt",
                reason:
                  lang === "ur"
                    ? "خارج ہے: وصولی کی امید نہ ہونے کی وجہ سے زکوٰۃ نہیں۔"
                    : "Excluded entirely: recovery is not expected.",
              },
            ].map((row) => (
              <li
                key={row.key}
                className="flex flex-wrap items-start justify-between gap-3 border-b pb-3 last:border-b-0 last:pb-0"
              >
                <div className="max-w-md">
                  <p className="font-medium">{row.label}</p>
                  <p className="mt-0.5 flex items-start gap-1.5 text-xs text-muted-foreground">
                    {row.included ? (
                      <CircleCheckBig className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
                    ) : (
                      <CircleX className="mt-0.5 size-3.5 shrink-0 text-destructive" aria-hidden />
                    )}
                    {row.reason}
                  </p>
                </div>
                <Money
                  value={row.value}
                  className={row.included ? "font-semibold" : "text-muted-foreground line-through"}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="no-print space-y-4 rounded-2xl border bg-card p-5 shadow-soft sm:p-6">
        <h3 className="text-sm font-semibold">{t.labels.nisabBasis}</h3>
        <div className="flex flex-wrap gap-2">
          <ChoiceButton
            active={input.nisabBasis === "silver"}
            onClick={() => update({ nisabBasis: "silver" })}
          >
            {t.labels.silverNisab}
          </ChoiceButton>
          <ChoiceButton
            active={input.nisabBasis === "gold"}
            onClick={() => update({ nisabBasis: "gold" })}
          >
            {t.labels.goldNisab}
          </ChoiceButton>
          <ChoiceButton
            active={input.nisabBasis === "manual"}
            onClick={() => update({ nisabBasis: "manual" })}
          >
            {t.labels.manual}
          </ChoiceButton>
        </div>
        {input.nisabBasis === "manual" && (
          <MoneyInput
            id="manual-nisab"
            label={t.results.nisab ?? ""}
            value={input.manualNisab}
            onChange={(v) => update({ manualNisab: v })}
          />
        )}
        <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          <p>
            {t.labels.silverNisab}: <Money value={r.silverNisab} />
          </p>
          <p>
            {t.labels.goldNisab}: <Money value={r.goldNisab} />
          </p>
        </div>
        <p className="flex gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          {t.dir === "rtl"
            ? "فقہ حنفی میں نقدی اور مخلوط اموال کے لیے عموماً چاندی کا نصاب اختیار کیا جاتا ہے تاکہ فقراء کو زیادہ فائدہ ہو۔"
            : "The Hanafi school generally applies the silver Nisab to cash and mixed assets, as it is more beneficial to the poor."}
        </p>
      </section>

      <div className="no-print flex flex-wrap gap-3">
        <Button className="min-h-11" variant="secondary" onClick={exportCsv}>
          <Sheet className="size-4" aria-hidden /> CSV
        </Button>
        <Button className="min-h-11" variant="secondary" onClick={exportJson}>
          <FileJson className="size-4" aria-hidden /> JSON
        </Button>
        <Button className="min-h-11" variant="outline" onClick={onEdit}>
          <Pencil className="size-4" aria-hidden /> {t.results.edit}
        </Button>
        <Button className="min-h-11" variant="ghost" onClick={onReset}>
          <RotateCcw className="size-4" aria-hidden /> {t.results.again}
        </Button>
      </div>

      <p className="rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
        {t.disclaimer}
      </p>
    </div>
    </ReportArea>
  );
}
