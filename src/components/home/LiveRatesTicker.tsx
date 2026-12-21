import { RefreshCw } from "lucide-react";
import { useLivePrices } from "@/lib/zakat/useLivePrices";

const TOLA = 11.664;
const GOLD_NISAB = 87.48;
const SILVER_NISAB = 612.36;

export function LiveRatesTicker({ lang }: { lang: "en" | "ur" }) {
  const p = useLivePrices({ currency: "PKR", autoRefresh: true, intervalMinutes: 30 });
  const ur = lang === "ur";
  const fmt = (n: number | null) =>
    n == null ? "…" : "Rs " + Math.round(n).toLocaleString("en-PK");
  const items = [
    { label: ur ? "سونا 24K فی تولہ" : "Gold 24K / tola", v: p.goldPerGram && p.goldPerGram * TOLA },
    { label: ur ? "چاندی فی تولہ" : "Silver / tola", v: p.silverPerGram && p.silverPerGram * TOLA },
    { label: ur ? "چاندی کا نصاب" : "Silver Nisab", v: p.silverPerGram && p.silverPerGram * SILVER_NISAB },
    { label: ur ? "سونے کا نصاب" : "Gold Nisab", v: p.goldPerGram && p.goldPerGram * GOLD_NISAB },
  ];
  const time = p.fetchedAt ? new Date(p.fetchedAt).toLocaleTimeString(ur ? "ur-PK" : "en-PK", { hour: "2-digit", minute: "2-digit" }) : null;
  return (
    <section aria-label={ur ? "لائیو ریٹس" : "Live rates"} className="glass-card mt-3 rounded-xl border-gold/40 p-3.5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5 font-medium text-primary">
          <span className={`size-2 rounded-full ${p.error ? "bg-destructive" : "bg-primary"}`} aria-hidden />
          {p.error ? (ur ? "آخری محفوظ ریٹ" : "Last saved rates") : ur ? "لائیو ریٹ (PKR)" : "Live rates (PKR)"}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden={!time} className={time ? undefined : "invisible"}>{ur ? "اپڈیٹ:" : "Updated"} {time ?? "00:00"}</span>
          <button type="button" onClick={p.refresh} className="flex size-9 items-center justify-center rounded-md hover:bg-muted" aria-label={ur ? "ریٹ ریفریش کریں" : "Refresh rates"}>
            <RefreshCw className={`size-4 ${p.loading ? "animate-spin" : ""}`} aria-hidden />
          </button>
        </span>
      </div>
            <dl className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {items.map((i) => (
          <div 
            key={i.label} 
            className="flex min-h-[76px] flex-col justify-between rounded-lg bg-white/40 dark:bg-white/5 border border-white/60 dark:border-white/10 p-2.5 text-center shadow-xs backdrop-blur-xs transition hover:border-gold/60">
            <dt className="text-xs font-medium text-muted-foreground leading-relaxed break-words">
              {i.label}
            </dt>
            <dd className="mt-1 text-sm font-bold text-foreground tracking-tight" dir="ltr">
              {fmt(i.v || null)}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
