import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/**
 * Hides the button from the very first paint when the app is already
 * installed (standalone display mode), before React hydrates. Without
 * this the server-rendered button flashes for a moment and then the
 * effect below removes it. Plain CSS, so it applies as soon as the
 * markup is parsed; the JS check stays as a fallback for older iOS.
 */
const standaloneGuard = (
  <style>{`@media (display-mode: standalone) { .install-app-btn { display: none !important; } }`}</style>
);

/**
 * Install button in three placements:
 * - "card": the explanatory card at the bottom of the home page.
 * - "header": a small pill in the top header, visible on every page.
 * - "menu": a full-width row inside the mobile menu.
 * Hidden entirely once the app is installed (standalone display mode).
 * Clicking runs the real install prompt captured early in __root.tsx;
 * when the browser offers no prompt, it shows manual instructions.
 */
export function InstallAppButton({
  lang,
  variant = "card",
}: {
  lang: "en" | "ur";
  variant?: "card" | "header" | "menu";
}) {
  const ur = lang === "ur";
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
    setInstalled(standalone);
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));
    const captured = (window as unknown as { __bipEvent?: BIPEvent }).__bipEvent;
    if (captured) setEvt(captured);
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); };
    const onInstalled = () => { setInstalled(true); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  if (installed) return null;

  const click = async () => {
    if (evt) { await evt.prompt(); await evt.userChoice; setEvt(null); }
    else setHelp((h) => !h);
  };

  const helpText = ios
    ? ur ? "سفاری میں نیچے Share بٹن دبائیں، پھر \"Add to Home Screen\" منتخب کریں۔" : "In Safari, tap the Share button, then choose \"Add to Home Screen\"."
    : ur ? "براؤزر مینو (⋮) کھولیں اور \"Install app\" یا \"Add to Home screen\" منتخب کریں۔" : "Open the browser menu (⋮) and choose \"Install app\" or \"Add to Home screen\".";

  if (variant === "header") {
    return (
      <span className="install-app-btn relative inline-flex">
        {standaloneGuard}
        <button
          type="button"
          onClick={click}
          className="flex items-center gap-1.5 rounded-lg border border-primary-foreground/30 bg-white/10 px-2.5 py-1.5 text-xs font-semibold tracking-wide transition hover:bg-white/20 sm:text-sm"
          aria-label={ur ? "ایپ انسٹال کریں" : "Install App"}
        >
          <Download className="size-4" aria-hidden />
          <span className="sm:hidden">{ur ? "انسٹال" : "Install"}</span>
          <span className="hidden sm:inline">{ur ? "ایپ انسٹال کریں" : "Install App"}</span>
        </button>
        {help && (
          <span className={`absolute top-full z-50 mt-2 flex w-64 items-start gap-2 rounded-lg border border-border/80 bg-card p-3 text-sm font-normal text-muted-foreground shadow-2xl ${ur ? "left-0" : "right-0"}`}>
            <span className="flex-1 leading-relaxed">{helpText}</span>
            <button type="button" onClick={() => setHelp(false)} className="flex size-8 shrink-0 items-center justify-center" aria-label={ur ? "بند کریں" : "Close"}><X className="size-4" aria-hidden /></button>
          </span>
        )}
      </span>
    );
  }

  if (variant === "menu") {
    return (
      <div className="install-app-btn">
        {standaloneGuard}
        <button
          type="button"
          onClick={click}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-start hover:bg-white/10"
        >
          <Download className="size-4 opacity-90" aria-hidden />
          <span>{ur ? "ایپ انسٹال کریں" : "Install App"}</span>
        </button>
        {help && (
          <p className="mx-3 mb-1 rounded-lg bg-white/10 p-3 text-sm leading-relaxed">{helpText}</p>
        )}
      </div>
    );
  }

  return (
    <div className="install-app-btn mt-4 rounded-xl border border-primary/25 bg-card p-3 shadow-soft">
      {standaloneGuard}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 flex-1 text-sm text-foreground">
          {ur ? "یہ ایپ اپنے موبائل یا کمپیوٹر پر انسٹال کریں — ایک کلک میں کھولیں۔" : "Install this app on your phone or computer for one-tap access."}
        </p>
        <Button onClick={click} className="min-h-11">
          <Download className="size-4" aria-hidden />
          {ur ? "ایپ انسٹال کریں" : "Install App"}
        </Button>
      </div>
      {help && (
        <div className="mt-3 flex items-start gap-2 rounded-lg bg-muted/60 p-3 text-sm text-muted-foreground">
          <p className="flex-1 leading-relaxed">{helpText}</p>
          <button type="button" onClick={() => setHelp(false)} className="flex size-9 items-center justify-center" aria-label={ur ? "بند کریں" : "Close"}><X className="size-4" aria-hidden /></button>
        </div>
      )}
    </div>
  );
}
