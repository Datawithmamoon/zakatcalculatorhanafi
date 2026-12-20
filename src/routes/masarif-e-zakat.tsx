import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { ReportArea } from "@/components/calculators/ReportArea";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
const title = "Masarif-e-Zakat Checker — Who Can Receive Zakat? | Zakat Calculator Hanafi";
const description =
  "Check in English or Urdu whether a person is eligible to receive Zakat under Hanafi fiqh: Muslim, non-Hashimi, not a direct relative or spouse, below Nisab, with full ownership (Tamleek).";

export const Route = createFileRoute("/masarif-e-zakat")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: `${SITE}/masarif-e-zakat` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:image", content: `${SITE}/logo.webp` },
      { name: "twitter:image", content: `${SITE}/logo.webp` },
    ],
    links: alternateLinks("/masarif-e-zakat"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Masarif-e-Zakat Checker",
          url: `${SITE}/masarif-e-zakat`,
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
            { "@type": "ListItem", position: 2, name: "Masarif-e-Zakat Checker", item: `${SITE}/masarif-e-zakat` },
          ],
        }),
      },
    ],
  }),
  component: MasarifPage,
});

type Q = { en: string; ur: string; okAnswer: boolean; failEn: string; failUr: string };

// Hanafi conditions for the recipient (Durr al-Mukhtar, Fatawa Hindiyya, Kitab al-Zakat, Bab al-Masarif).
export const QUESTIONS: Q[] = [
  { en: "Is the recipient a Muslim?", ur: "کیا وصول کنندہ مسلمان ہے؟", okAnswer: true,
    failEn: "Obligatory Zakat cannot be given to a non-Muslim; voluntary charity (Sadaqah) may be given.",
    failUr: "فرض زکوٰۃ غیر مسلم کو نہیں دی جا سکتی؛ نفلی صدقہ دیا جا سکتا ہے۔" },
  { en: "Is the recipient a Hashimi / Sayyid (from Banu Hashim)?", ur: "کیا وصول کنندہ ہاشمی / سید (بنو ہاشم) ہے؟", okAnswer: false,
    failEn: "Zakat is not permissible for Banu Hashim (Sayyids); help them with gifts or voluntary charity.",
    failUr: "بنو ہاشم (سادات) کو زکوٰۃ دینا جائز نہیں؛ ان کی مدد ہدیہ یا نفلی صدقہ سے کریں۔" },
  { en: "Is the recipient your parent, grandparent, child, grandchild, or spouse?", ur: "کیا وصول کنندہ آپ کے والدین، دادا/دادی، نانا/نانی، اولاد، پوتا/نواسا یا میاں/بیوی ہے؟", okAnswer: false,
    failEn: "Zakat cannot be given to one's ascendants, descendants, or spouse. Siblings, uncles, aunts and other relatives may receive it if eligible.",
    failUr: "اپنے اصول (والدین وغیرہ)، فروع (اولاد وغیرہ) اور میاں/بیوی کو زکوٰۃ نہیں دی جا سکتی۔ بہن بھائی، چچا، ماموں، خالہ وغیرہ مستحق ہوں تو دے سکتے ہیں۔" },
  { en: "Does the recipient own accessible wealth or surplus goods (beyond basic needs and debts) equal to the silver Nisab (612.36 g)? A stranded traveller cut off from wealth at home answers No.", ur: "کیا وصول کنندہ کے پاس یہاں قابلِ رسائی، حاجتِ اصلیہ اور قرض سے زائد، چاندی کے نصاب (612.36 گرام) کے برابر مال یا سامان ہے؟ گھر کے مال سے کٹا ہوا مسافر ”نہیں“ منتخب کرے۔", okAnswer: false,
    failEn: "A person who owns Nisab beyond basic needs is not a Zakat recipient (ghani).",
    failUr: "جو شخص حاجتِ اصلیہ سے زائد نصاب کا مالک ہو وہ غنی ہے، اسے زکوٰۃ نہیں دی جا سکتی۔" },
  { en: "Will the Zakat be handed over into the recipient's full ownership (not spent on a mosque, burial or public project)?", ur: "کیا زکوٰۃ مستحق کو مالک بنا کر دی جائے گی (مسجد کی تعمیر، کفن دفن یا رفاہی منصوبے پر براہ راست خرچ نہیں)؟", okAnswer: true,
    failEn: "Tamleek (transfer of ownership to an eligible person) is a condition; Zakat cannot be spent directly on mosques, burial or public works.",
    failUr: "تملیک (مستحق کو مالک بنانا) شرط ہے؛ مسجد، کفن دفن یا رفاہی کاموں پر براہ راست زکوٰۃ ادا نہیں ہوتی۔" },
];

export function evaluate(answers: boolean[]): number | null {
  const i = answers.findIndex((a, idx) => a !== QUESTIONS[idx]?.okAnswer);
  return i === -1 ? null : i;
}

export const CATEGORIES = [
  { id: "faqir", en: "Poor (Faqir)", ur: "فقیر", noteEn: "Owns less than the Nisab beyond basic needs.", noteUr: "حاجتِ اصلیہ سے زائد نصاب سے کم مال کا مالک ہے۔" },
  { id: "miskin", en: "Needy (Miskin)", ur: "مسکین", noteEn: "Has little or nothing and is in severe need.", noteUr: "بہت کم یا کچھ نہیں رکھتا اور سخت ضرورت مند ہے۔" },
  { id: "gharim", en: "Debtor (Gharim)", ur: "مقروض (غارم)", noteEn: "Debt owed to people exceeds accessible assets, so the net wealth is below the Nisab.", noteUr: "بندوں کا قرض قابلِ رسائی مال سے زائد ہے، اس لیے خالص مال نصاب سے کم ہے۔" },
  { id: "ibn-sabil", en: "Stranded traveller (Ibn al-Sabil)", ur: "مسافر (ابن السبیل)", noteEn: "Cut off from wealth at home and in need while travelling.", noteUr: "سفر میں گھر کے مال سے کٹا ہوا اور ضرورت مند ہے۔" },
  { id: "other", en: "Other / not sure", ur: "دیگر / معلوم نہیں", noteEn: "Eligibility is judged by the conditions below.", noteUr: "اہلیت کا فیصلہ نیچے والی شرائط سے ہوگا۔" },
] as const;

function MasarifPage() {
  const { lang } = useLangPref();
  const ur = lang === "ur";
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [category, setCategory] = useState<(typeof CATEGORIES)[number] | null>(null);
  const step = answers.length;
  const failIdx = evaluate(answers);
  const failed = failIdx !== null;
  const done = failed || step === QUESTIONS.length;

  return (
    <PublicShell>
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          {ur ? "ہوم" : "Home"}
        </Link>
        <span className="opacity-60">/</span>
        <span className="font-medium text-foreground">{ur ? "مصارفِ زکوٰۃ چیکر" : "Zakat Eligibility Checker"}</span>
      </nav>
      <section className="py-4 text-center">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{ur ? "مصارفِ زکوٰۃ چیکر" : "Zakat Eligibility Checker"}</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          {ur ? "فقہ حنفی کے مطابق جانیں کہ کسی شخص کو زکوٰۃ دینا جائز ہے یا نہیں۔" : "Find out under Hanafi fiqh whether a person may receive your Zakat."}
        </p>
        <p className="mx-auto mt-2 max-w-xl text-xs text-muted-foreground">
          {ur ? "نوٹ: مؤلفۃ القلوب کا مصرف حنفیہ کے نزدیک اب ساقط ہے، اس لیے چیکر میں شامل نہیں۔ مقروض سے مراد بندوں کے قرض میں گرفتار شخص ہے۔" : "Note: the category of al-mu'allafat qulubuhum is treated as lapsed in the Hanafi school, so it is not included in this checker. A debtor (gharim) means one burdened by debts owed to people."}
        </p>
      </section>
      <Card className="mx-auto max-w-2xl shadow-soft">
        {!category ? (
          <CardContent className="pt-6">
            <p className="mb-3 font-semibold">{ur ? "وصول کنندہ کس مصرف میں آتا ہے؟" : "Which recipient category applies?"}</p>
            <div className="grid gap-2">
              {CATEGORIES.map((c) => (
                <Button key={c.id} variant="outline" className="min-h-11 justify-start" onClick={() => setCategory(c)}>
                  {ur ? c.ur : c.en}
                </Button>
              ))}
            </div>
          </CardContent>
        ) : (
          <>
        <CardHeader>
          <div className="h-2 w-full overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuemin={0} aria-valuemax={QUESTIONS.length} aria-valuenow={step}>
            <div className="h-full bg-primary transition-all" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
          </div>
          {!done && <CardTitle className="mt-4 text-lg leading-relaxed">{ur ? QUESTIONS[step]!.ur : QUESTIONS[step]!.en}</CardTitle>}
        </CardHeader>
        <CardContent>
          {!done ? (
            <div className="grid grid-cols-2 gap-3">
              <Button className="min-h-11" onClick={() => setAnswers([...answers, true])}>{ur ? "ہاں" : "Yes"}</Button>
              <Button variant="outline" className="min-h-11" onClick={() => setAnswers([...answers, false])}>{ur ? "نہیں" : "No"}</Button>
            </div>
          ) : (
            <ReportArea
              ur={ur}
              title={ur ? "مصارفِ زکوٰۃ کا نتیجہ" : "Zakat eligibility result"}
              filename="masarif-e-zakat"
              shareText={
                failed
                  ? ur
                    ? "زکوٰۃ دینا جائز نہیں"
                    : "Zakat may NOT be given"
                  : ur
                    ? "زکوٰۃ دینا جائز ہے"
                    : "Zakat may be given"
              }
            >
            <div aria-live="polite">
              <div className={`flex items-start gap-3 rounded-lg p-4 ${failed ? "bg-destructive/10" : "bg-primary/10"}`}>
                {failed ? <XCircle className="size-6 shrink-0 text-destructive" aria-hidden /> : <CheckCircle2 className="size-6 shrink-0 text-primary" aria-hidden />}
                <div>
                  <p className="font-semibold text-foreground">
                    {failed ? (ur ? "زکوٰۃ دینا جائز نہیں" : "Zakat may NOT be given") : ur ? "زکوٰۃ دینا جائز ہے" : "Zakat may be given"}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {failed ? (ur ? QUESTIONS[failIdx]!.failUr : QUESTIONS[failIdx]!.failEn)
                      : ur ? `تمام شرائط پوری ہیں۔ یہ شخص مصارفِ زکوٰۃ میں شامل ہے: ${category.ur}۔ ${category.noteUr}` : `All conditions are met; this person falls among the Zakat recipients: ${category.en}. ${category.noteEn}`}
                  </p>
                </div>
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {answers.map((a, i) => (
                  <li key={i} className="flex items-start justify-between gap-4 border-b border-border/60 pb-2 last:border-b-0">
                    <span className="text-muted-foreground">{ur ? QUESTIONS[i]!.ur : QUESTIONS[i]!.en}</span>
                    <span className="shrink-0 font-medium">{a ? (ur ? "ہاں" : "Yes") : ur ? "نہیں" : "No"}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                {ur ? "حوالہ: سورۃ التوبہ 60؛ الدر المختار، فتاویٰ ہندیہ (باب المصرف)۔ پیچیدہ صورت میں مستند مفتی سے رجوع کریں۔" : "Sources: Qur'an 9:60; Durr al-Mukhtar, Fatawa Hindiyya (Bab al-Masrif). Consult a qualified Mufti for complex cases."}
              </p>
              <Button variant="outline" className="no-print mt-4 min-h-11" onClick={() => { setAnswers([]); setCategory(null); }}>
                <RotateCcw className="size-4" aria-hidden />{ur ? "دوبارہ چیک کریں" : "Check again"}
              </Button>
            </div>
            </ReportArea>
          )}
        </CardContent>
          </>
        )}
      </Card>
    </PublicShell>
  );
}
