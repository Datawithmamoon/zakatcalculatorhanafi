import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  CheckCircle2,
  Coins,
  FileText,
  HelpCircle,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface HomeSeoContentProps {
  lang: "en" | "ur";
}

export function HomeSeoContent({ lang }: HomeSeoContentProps) {
  const ur = lang === "ur";

  return (
    <article
      dir={ur ? "rtl" : "ltr"}
      className="mt-12 rounded-2xl border border-border/60 bg-card p-6 text-foreground shadow-sm sm:p-10"
    >
      {/* مقالے کا ہیڈر اور خلاصہ (Abstract) */}
      <header className="border-b border-border/50 pb-8 text-center sm:pb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary sm:text-sm">
          <BookOpen className="size-4" aria-hidden />
          <span>
            {ur
              ? "تحقیقی مقالہ و فقہی رہنمائی برائے زکوٰۃ حنفی"
              : "Scholarly Treatise on Hanafi Zakat Jurisprudence"}
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {ur
            ? "فقہ حنفی میں زکوٰۃ کے اصولی قواعد، نصابِ مال اور جدید مالیاتی مسائل کی تحقیق"
            : "Fundamental Rules, Nisab Thresholds, and Modern Financial Assets in Hanafi Fiqh"}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {ur
            ? "زکوٰۃ اسلام کے بنیادی ارکان میں سے ایک فرضِ عین مالی عبادت ہے جس کا مقصد دولت کے ارتکاز کا خاتمہ، معاشرتی توازن کا قیام اور اموال کی تطہیر ہے۔ یہ جامع مقالہ معتبر فقہی ماخذات (الہدایۃ، فتاویٰ شامی، عالمگیری) اور عصرِ حاضر کے مالیاتی تقاضوں کی روشنی میں نصاب، سال کی شرط اور جدید اثاثوں کے احکام پیش کرتا ہے۔"
            : "Zakat is a compulsory pillar of Islamic worship designed to purify wealth, eliminate unjust accumulation, and protect society's vulnerable. This treatise examines Nisab thresholds, the lunar year requirement (Hawl), and contemporary wealth classifications in accordance with authoritative Hanafi texts."}
        </p>
      </header>

      {/* پہلا سیکشن: فلسفہ اور بنیادی شرائط */}
      <section className="mt-8 space-y-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <ShieldCheck className="size-6 text-primary" aria-hidden />
          <span>
            {ur ? "1. وجوبِ زکوٰۃ کی بنیادی شرائط و اہلیت" : "1. Essential Prerequisites for Zakat Liability"}
          </span>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {ur
            ? "فقہ حنفی کے مطابق زکوٰۃ کسی بھی شخص پر اس وقت فرض ہوتی ہے جب اس میں مندرجہ ذیل پانچ شرائط بیک وقت پائی جائیں:"
            : "Under Hanafi jurisprudence, Zakat becomes strictly obligatory (Fard) upon an individual only when five prerequisite conditions are simultaneously fulfilled:"}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 text-sm leading-relaxed sm:text-base">
          <li className="flex items-start gap-2 rounded-xl bg-muted/30 p-3.5 border border-border/40">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              <strong>{ur ? "اسلام اور حریت:" : "Islam & Freedom:"}</strong>{" "}
              {ur
                ? "مسلمان ہونا اور خود مختار ہونا بنیادی شرط ہے۔ غیر مسلم پر زکوٰۃ فرض نہیں ہے۔"
                : "The individual must be a free Muslim. Non-Muslims are not subject to Zakat obligations."}
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl bg-muted/30 p-3.5 border border-border/40">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              <strong>{ur ? "بلوغت و عقل (احناف کا متفقہ مؤقف):" : "Puberty & Sanity (Hanafi Consensus):"}</strong>{" "}
              {ur
                ? "جمہور احناف کے نزدیک نابالغ بچے اور مجنون کے مال پر زکوٰۃ واجب نہیں ہوتی۔"
                : "Unlike other schools, Hanafi fiqh holds that children and mentally incapacitated persons are exempt from Zakat."}
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl bg-muted/30 p-3.5 border border-border/40">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              <strong>{ur ? "ملکیتِ تامہ (مکمل اختیار):" : "Absolute Ownership (Milkiyyat-e-Taammah):"}</strong>{" "}
              {ur
                ? "مال پر شخص کا مکمل قبضہ اور قانونی و عملی تصرف کا اختیار ہونا لازمی ہے۔"
                : "The owner must have full physical possession and unrestricted legal control over the asset."}
            </span>
          </li>
          <li className="flex items-start gap-2 rounded-xl bg-muted/30 p-3.5 border border-border/40">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            <span>
              <strong>{ur ? "حوائجِ اصلیہ سے زائد ہونا:" : "Surplus to Primary Living Needs:"}</strong>{" "}
              {ur
                ? "رہائشی مکان، استعمال کی گاڑی، گھریلو سامان اور پیشہ ورانہ آلات زکوٰۃ سے مستثنیٰ ہیں۔"
                : "Primary residence, personal vehicles, household utilities, and professional tools are strictly exempt."}
            </span>
          </li>
        </ul>
      </section>

      {/* دوسرا سیکشن: نصاب کا تقابلی جدول اور "خلطِ اموال" کا اصول */}
      <section className="mt-10 space-y-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <Scale className="size-6 text-gold" aria-hidden />
          <span>
            {ur
              ? "2. نصابِ زکوٰۃ کی فقہی تحقیق: سونا بمقابلہ چاندی"
              : "2. The Scholarly Rule of Nisab: Gold vs. Silver Threshold"}
          </span>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {ur
            ? "نصاب سے مراد مال کی وہ کم از کم شرعی حد ہے جس پر پہنچنے کے بعد مالک صاحبِ نصاب قرار پاتا ہے۔ نبی کریم ﷺ کے دور سے سونے اور چاندی دونوں کے نصاب کی مقدار احادیثِ صحیحہ سے طے شدہ ہے:"
            : "Nisab is the divine financial benchmark qualifying an owner for Zakat liability. The Prophetic sunnah established precise standards for both gold and silver:"}
        </p>

        {/* جدول برائے نصاب */}
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm sm:text-base rtl:text-right">
            <thead className="bg-muted/60 text-foreground">
              <tr>
                <th className="p-3 font-semibold">{ur ? "دھات / اثاثہ" : "Metal / Asset"}</th>
                <th className="p-3 font-semibold">{ur ? "روایتی پیمانہ (تولہ/مثقال)" : "Traditional Measure"}</th>
                <th className="p-3 font-semibold">{ur ? "بین الاقوامی معیار (گرام)" : "Metric Standard (Grams)"}</th>
                <th className="p-3 font-semibold">{ur ? "اطلاق کا شرعی اصول" : "Application Rule"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              <tr className="hover:bg-muted/20">
                <td className="p-3 font-medium text-gold">{ur ? "خالص چاندی (Silver)" : "Silver"}</td>
                <td className="p-3">52.5 {ur ? "تولہ (200 درہم)" : "Tolas (200 Dirhams)"}</td>
                <td className="p-3 font-mono">612.36 {ur ? "گرام" : "Grams"}</td>
                <td className="p-3 text-xs sm:text-sm">
                  {ur
                    ? "نقدی، تجارتی مال یا مخلوط اموال کے لیے یہی عمومی نصاب ہے۔"
                    : "Universal standard applied whenever cash, merchandise, or mixed assets exist."}
                </td>
              </tr>
              <tr className="hover:bg-muted/20">
                <td className="p-3 font-medium text-amber-500">{ur ? "خالص سونا (Gold)" : "Gold"}</td>
                <td className="p-3">7.5 {ur ? "تولہ (20 دینار)" : "Tolas (20 Dinars)"}</td>
                <td className="p-3 font-mono">87.48 {ur ? "گرام" : "Grams"}</td>
                <td className="p-3 text-xs sm:text-sm">
                  {ur
                    ? "صرف اس وقت لاگو ہوتا ہے جب ملکیت میں سونے کے علاوہ ایک روپیہ بھی نقدی یا چاندی نہ ہو۔"
                    : "Applies exclusively when an individual possesses gold alone with zero cash or silver."}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* فقہی نوٹ: خلطِ اموال */}
        <div className="rounded-xl border border-gold/30 bg-gold/10 p-4 text-sm leading-relaxed text-foreground sm:text-base">
          <p className="font-semibold text-gold">
            {ur ? "فقہی نکتہ برائے خلطِ اموال (رد المحتار / فتاویٰ شامی):" : "Crucial Hanafi Rule: Mixed Wealth Principle (Radd al-Muhtar):"}
          </p>
          <p className="mt-1 text-muted-foreground">
            {ur
              ? "اگر کسی شخص کے پاس صرف 2 تولہ سونا ہو (جو سونے کے نصاب سے کم ہے)، لیکن ساتھ میں 20,000 روپے کیش یا کچھ چاندی بھی موجود ہو، تو فقہ حنفی کے مسلمہ قاعدے کے تحت چاندی کا نصاب دیکھا جائے گا۔ چونکہ سونے اور نقدی کی مشترکہ قیمت 52.5 تولہ چاندی کی مالیت سے تجاوز کر جائے گی، لہٰذا اس شخص پر بلا تفریق 2.5 فیصد زکوٰۃ ادا کرنا فرض ہو جائے گی کیونکہ یہ 'انفع للفقراء' (مستحقین کے لیے زیادہ نفع بخش) ہے۔"
              : "If a person holds below 7.5 tolas of gold (e.g. 2 tolas) but also holds cash or trade goods, both values are merged. Under Hanafi consensus, silver Nisab governs mixed holdings because it is 'Anfa' lil-Fuqara' (most beneficial to the poor)."}
          </p>
        </div>
      </section>

      {/* تیسرا سیکشن: جدید مالیاتی اثاثہ جات */}
      <section className="mt-10 space-y-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <Coins className="size-6 text-primary" aria-hidden />
          <span>
            {ur ? "3. عصرِ حاضر کے مالیاتی اثاثوں کے تفصیلی احکام" : "3. Rulings on Contemporary Financial Assets"}
          </span>
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
            <h4 className="font-bold text-foreground">
              {ur ? "استعمال کے سونے چاندی کے زیورات:" : "Worn Gold & Silver Jewelry:"}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {ur
                ? "احناف کا متفقہ مؤقف ہے کہ خواتین کے زیرِ استعمال زیورات پر بھی زکوٰۃ بدستور واجب ہے، چاہے وہ روزمرہ کے استعمال میں ہی کیوں نہ ہوں۔ سونے اور چاندی کی ذات میں نمو (بڑھوتری) رکھی گئی ہے۔"
                : "Hanafi jurisprudence mandates Zakat on all gold and silver jewelry owned by women, whether worn daily or stored, due to inherent intrinsic growth (Thamaniyyah)."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
            <h4 className="font-bold text-foreground">
              {ur ? "پلاٹ، جائیداد اور رئیل اسٹیٹ فائلز:" : "Plots, Real Estate & Files:"}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {ur
                ? "اگر پلاٹ منافع پر آگے بیچنے کی نیت سے خریدا گیا تھا، تو وہ مالِ تجارت ہے اور ہر سال اس کی موجودہ مارکیٹ ویلیو پر 2.5 فیصد زکوٰۃ ہوگی۔ ذاتی گھر یا کرایہ پر چڑھانے کے لیے خریدی گئی جائیداد پر کوئی زکوٰۃ نہیں ہے۔"
                : "Plots purchased strictly for resale are business inventory (Urud al-Tijarah); Zakat is due on their live market valuation annually. Plots retained for personal home construction or rental income are exempt."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
            <h4 className="font-bold text-foreground">
              {ur ? "اسٹاک مارکیٹ، شیئرز اور میوچل فنڈز:" : "Stock Market Shares & Mutual Funds:"}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {ur
                ? "اگر شیئرز قلیل مدتی تجارت (Capital Gain) کی نیت سے لیے گئے ہیں تو ان کی مارکیٹ پرائس پر زکوٰۃ ہوگی۔ اگر طویل مدتی ڈیویڈنڈ کے لیے رکھے گئے ہیں تو کمپنی کے زکوٰۃ کے قابل اثاثوں (Cash + Inventory) کے تناسب سے زکوٰۃ نکالی جائے گی۔"
                : "Shares held for short-term trading are valued at current market price. Shares held for dividend yields are zakatable only on the underlying company's liquid and inventory assets."}
            </p>
          </div>

          <div className="rounded-xl border border-border/60 bg-muted/20 p-4">
            <h4 className="font-bold text-foreground">
              {ur ? "کمیٹی (بی سی) اور پراویڈنٹ فنڈ:" : "Chit Funds (BC) & Provident Funds:"}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {ur
                ? "کمیٹی میں جتنی اقساط آپ جمع کرا چکے ہیں وہ آپ کا قرض ہے، جب وصول ہو گی یا وصول ہونے کی یقین دہانی ہو تو زکوٰۃ میں شمار ہوگی۔ جی پی فنڈ / پراویڈنٹ فنڈ پر ریٹائرمنٹ کے بعد وصولی کے وقت زکوٰۃ واجب ہوتی ہے۔"
                : "Contributions paid into committee/chit funds represent recoverable debt and are included in Zakat calculations. Mandatory Provident Fund balances become zakatable upon physical receipt."}
            </p>
          </div>
        </div>
      </section>

      {/* چوتھا سیکشن: اندرونی روابط اور دیگر اسلامی فرائض */}
      <section className="mt-10 rounded-xl bg-primary/5 p-6 border border-primary/20">
        <h3 className="text-lg font-bold text-foreground sm:text-xl">
          {ur
            ? "متعلقہ اسلامی مالیاتی فرائض اور خصوصی کیلکیولیٹرز"
            : "Interlinked Islamic Financial Duties & Specialized Tools"}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          {ur
            ? "شریعتِ مطہرہ میں زکوٰۃ کے علاوہ زرعی پیداوار، عید الفطر کے صدقات، ازدواجی مہر اور ترکہ و وراثت کی تقسیم کے الگ الگ قوانین وضع فرمائے گئے ہیں جن کے لیے ہم نے علیحدہ خودمختار ٹولز فراہم کیے ہیں:"
            : "Islamic law establishes distinct obligations for agricultural yield, Eid charity, marital dowry, and estate division. Utilize our specialized calculators for each:"}
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm">
          <Link
            to="/fitrana-calculator"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <span>{ur ? "فطرانہ کیلکیولیٹر (صدقۃ الفطر)" : "Fitrana (Sadaqat al-Fitr)"}</span>
            <span className="text-xs text-muted-foreground">&larr;</span>
          </Link>
          <Link
            to="/ushr-calculator"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <span>{ur ? "عشر کیلکیولیٹر (زرعی زکوٰۃ)" : "Ushr (Agricultural Zakat)"}</span>
            <span className="text-xs text-muted-foreground">&larr;</span>
          </Link>
          <Link
            to="/haq-mehr-calculator"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <span>{ur ? "حق مہر کیلکیولیٹر (مہرِ شرعی)" : "Haq Mehr (Silver Benchmark)"}</span>
            <span className="text-xs text-muted-foreground">&larr;</span>
          </Link>
          <Link
            to="/inheritance-calculator"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <span>{ur ? "اسلامی وراثت کیلکیولیٹر (فرائض)" : "Inheritance & Faraid Shares"}</span>
            <span className="text-xs text-muted-foreground">&larr;</span>
          </Link>
          <Link
            to="/masarif-e-zakat"
            className="flex items-center justify-between rounded-lg border border-border bg-card p-3 font-medium transition-colors hover:border-primary hover:text-primary"
          >
            <span>{ur ? "مصارفِ زکوٰۃ چیکر (اہلیت)" : "Zakat Eligibility (Masarif)"}</span>
            <span className="text-xs text-muted-foreground">&larr;</span>
          </Link>
          <Link
            to="/zakat-calculator"
            className="flex items-center justify-between rounded-lg border border-primary/40 bg-primary/10 p-3 font-medium text-primary transition-colors hover:bg-primary/20"
          >
            <span>{ur ? "مرکزی زکوٰۃ کیلکیولیٹر" : "Full Zakat Wizard"}</span>
            <span className="text-xs">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* پانچواں سیکشن: ریسرچ پر مبنی عمومی سوالات (FAQ) مع Semantic H2 */}
      <section className="mt-10 space-y-4">
        <h3 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <HelpCircle className="size-6 text-primary" aria-hidden />
          <span>
            {ur
              ? "4. کثرت سے پوچھے جانے والے فقہی سوالات و جوابات"
              : "4. Frequently Asked Jurisprudential Inquiries (FAQ)"}
          </span>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {ur
            ? "عوام الناس کی آسانی کے لیے فقہ حنفی کے فتاویٰ کے مطابق روزمرہ کے بنیادی اور پیچیدہ سوالات کے مدلل جوابات درج ہیں:"
            : "Practical, fatwa-grounded responses to common real-world financial dilemmas:"}
        </p>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger headingLevel="h2" className="text-base font-semibold sm:text-lg">
              {ur
                ? "کیا زکوٰۃ کی ادائیگی کے لیے پورا ایک سال انتظار کرنا لازمی ہے یا پیشگی دی جا سکتی ہے؟"
                : "Can Zakat be paid in advance before the lunar year (Hawl) completes?"}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ur
                ? "اگر کوئی شخص صاحبِ نصاب ہے، تو وہ اپنے متوقع اموال کی زکوٰۃ سال پورا ہونے سے پہلے بھی پیشگی ادا کر سکتا ہے۔ جب سال مکمل ہو جائے تو حتمی حساب کر لیا جائے؛ اگر کچھ رقم باقی ہو تو ادا کر دی جائے اور اگر اضافی دی جا چکی ہو تو اگلے سال میں ایڈجسٹ ہو سکتی ہے۔"
                : "Yes. Once an individual reaches Nisab, Hanafi fiqh permits prepaying Zakat months or even years in advance. When the annual Hawl anniversary concludes, a final tally reconciles any surplus or deficit."}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger headingLevel="h2" className="text-base font-semibold sm:text-lg">
              {ur
                ? "اگر سال کے درمیان میں اضافی رقم آ جائے تو کیا اس پر نیا سال گنا جائے گا؟"
                : "If new wealth is acquired during the year, does it start a fresh lunar year?"}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ur
                ? "فقہ حنفی کا متفقہ قاعدہ یہ ہے کہ جنسِ مال ایک ہو (مثلاً نقدی) تو سال کے درمیان حاصل ہونے والی رقم کے لیے الگ سال شمار نہیں ہوگا، بلکہ سال کی حتمی تاریخ پر موجود مجموعی رقم پر ہی زکوٰۃ نکالی جائے گی (المال المستفاد اثناء الحول یضم الی اصل المال)۔"
                : "Under Hanafi law, newly acquired wealth of the same category (e.g. cash, gold) merges with existing assets. It is taxed alongside the primary sum on your established annual anniversary without resetting a separate 12-month clock."}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger headingLevel="h2" className="text-base font-semibold sm:text-lg">
              {ur
                ? "قرض کی کٹوتی کے کیا اصول ہیں؟ طویل مدتی قرضہ کیسے مائنس ہوگا؟"
                : "What liabilities can be deducted from total zakatable assets?"}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ur
                ? "وہ قرضے جو زکوٰۃ کے سال کے اختتام پر فوری واجب الادا ہوں (مثلاً دکان داروں کے بل، قریبی میعاد کے ذاتی قرضے، بجلی کے بل) پوری طرح منہا ہوں گے۔ جہاں تک طویل مدتی قرضوں (مثلاً 20 سالہ ہاؤس لون) کا تعلق ہے تو معتبر مفتیانِ کرام کے نزدیک صرف رواں سال کی واجب الادا اقساط مائنس کی جائیں گی، نہ کہ پوری عمر کا قرض۔"
                : "Immediate short-term debts and outstanding operational bills are fully deductible. For multi-decade obligations (such as mortgage loans), contemporary Hanafi councils allow deducting solely the impending installments due within the immediate 12 months."}
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger headingLevel="h2" className="text-base font-semibold sm:text-lg">
              {ur
                ? "زکوٰۃ کس کو دی جا سکتی ہے اور کن قریبی رشتوں کو دینا ممنوع ہے؟"
                : "Who is eligible to receive Zakat, and which direct relatives are barred?"}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {ur
                ? "زکوٰۃ اپنے اصول (ماں، باپ، دادا، دادی) اور فروع (بیٹا، بیٹی، پوتا، نواسی) اور بیوی/شوہر کو دینا جائز نہیں۔ اسی طرح بنو ہاشم (ساداتِ کرام) کو بھی زکوٰۃ نہیں دی جا سکتی۔ اس کے علاوہ مستحق بہن، بھائی، چچا، ماموں، خالہ، پھوپھی اور دیگر قریبی مستحق رشتے داروں کو زکوٰۃ دینا نہ صرف جائز بلکہ دہرے اجر (صلہ رحمی + زکوٰۃ) کا باعث ہے۔"
                : "Zakat cannot be given to ascendants (parents, grandparents), descendants (children, grandchildren), one's spouse, or members of Banu Hashim (Syeds). Conversely, eligible siblings, uncles, aunts, and cousins who fall below the Nisab threshold are entitled and offer double reward."}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* فوٹر اور حوالہ جات */}
      <footer className="mt-8 border-t border-border/50 pt-4 text-xs text-muted-foreground">
        <p>
          {ur
            ? "مستند فقہی مراجع: الہدایۃ فی شرح بدایۃ المبتدی (علامہ برہان الدین مرغینانی)، رد المحتار علی الدر المختار (علامہ ابن عابدین الشامی)، الفتاویٰ الہندیۃ / عالمگیری۔"
            : "Authoritative references: Al-Hidayah (Al-Marghinani), Radd al-Muhtar / Fatawa Shami (Ibn Abidin), Al-Fatawa al-Hindiyyah (Alamgiri)."}
        </p>
      </footer>
    </article>
  );
}
