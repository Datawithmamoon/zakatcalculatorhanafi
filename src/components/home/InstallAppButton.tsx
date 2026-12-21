import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/**
 * Both labels are always in the markup; plain CSS picks which one shows
 * based on display mode, from the very first paint and before React
 * hydrates. In the installed (standalone) app the button stays visible
 * as "Reinstall" so users can refresh to the new logo, with no flicker
 * or layout shift. The JS `installed` state only decides what a click
 * does, and the `is-installed` class covers the moment right after a
 * fresh install in the browser, before display mode changes.
 */
const labelStyles = (
  <style>{`
    .install-label-reinstall { display: none; }
    @media (display-mode: standalone) {
      .install-label-normal { display: none !important; }
      .install-label-reinstall { display: inline !important; }
    }
    .install-app-btn.is-installed .install-label-normal { display: none !important; }
    .install-app-btn.is-installed .install-label-reinstall { display: inline !important; }
  `}</style>
);

/**
 * Install button in three placements:
 * - "card": the explanatory card at the bottom of the home page.
 * - "header": a small pill in the top header, visible on every page.
 * - "menu": a full-width row inside the mobile menu.
 * Always visible. In a browser, clicking runs the real install prompt
 * captured early in __root.tsx; when the browser offers no prompt, it
 * shows manual instructions. In the installed app it becomes a
 * "Reinstall" button whose click explains deleting the old app and
 * installing again from the website to get the new logo.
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

  const click = async () => {
    if (!installed && evt) { await evt.prompt(); await evt.userChoice; setEvt(null); }
    else setHelp((h) => !h);
  };

  const helpText = installed
    ? ur
      ? "پہلے پرانی ایپ ان انسٹال کریں، پھر ویب سائٹ zakatcalculatorhanafi.lovable.app کھول کر دوبارہ انسٹال کریں۔ اس سے نیا لوگو آ جائے گا۔"
      : "First delete the old app, then open zakatcalculatorhanafi.lovable.app and install again. This brings the new logo."
    : ios
      ? ur ? "سفاری میں نیچے Share بٹن دبائیں، پھر \"Add to Home Screen\" منتخب کریں۔" : "In Safari, tap the Share button, then choose \"Add to Home Screen\"."
      : ur ? "براؤزر مینو (⋮) کھولیں اور \"Install app\" یا \"Add to Home screen\" منتخب کریں۔" : "Open the browser menu (⋮) and choose \"Install app\" or \"Add to Home screen\".";

  const rootClass = `install-app-btn${installed ? " is-installed" : ""}`;

  if (variant === "header") {
    return (
      <span className={`${rootClass} relative inline-flex`}>
        {labelStyles}
        <button
          type="button"
          onClick={click}
          className="flex items-center gap-1.5 rounded-lg border border-primary-foreground/30 bg-white/10 px-2.5 py-1.5 text-xs font-semibold tracking-wide transition hover:bg-white/20 sm:text-sm"
          aria-label={ur ? "ایپ انسٹال کریں" : "Install App"}
        >
          <Download className="size-4" aria-hidden />
          <span className="install-label-normal sm:hidden">{ur ? "انسٹال" : "Install"}</span>
          <span className="install-label-normal hidden sm:inline">{ur ? "ایپ انسٹال کریں" : "Install App"}</span>
          <span className="install-label-reinstall">{ur ? "دوبارہ انسٹال کریں" : "Reinstall"}</span>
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
      <div className={rootClass}>
        {labelStyles}
        <button
          type="button"
          onClick={click}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-start hover:bg-white/10"
        >
          <Download className="size-4 opacity-90" aria-hidden />
          <span className="install-label-normal">{ur ? "ایپ انسٹال کریں" : "Install App"}</span>
          <span className="install-label-reinstall">{ur ? "دوبارہ انسٹال کریں" : "Reinstall"}</span>
        </button>
        {help && (
          <p className="mx-3 mb-1 rounded-lg bg-white/10 p-3 text-sm leading-relaxed">{helpText}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`${rootClass} mt-4 rounded-xl border border-primary/25 bg-card p-3 shadow-soft`}>
      {labelStyles}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="min-w-0 flex-1 text-sm text-foreground">
          <span className="install-label-normal">{ur ? "یہ ایپ اپنے موبائل یا کمپیوٹر پر انسٹال کریں — ایک کلک میں کھولیں۔" : "Install this app on your phone or computer for one-tap access."}</span>
          <span className="install-label-reinstall">{ur ? "نیا لوگو آ گیا ہے۔ پرانی ایپ ان انسٹال کر کے دوبارہ انسٹال کر لیں۔" : "A new logo is available. Delete the old app and reinstall."}</span>
        </p>
        <Button onClick={click} className="min-h-11">
          <Download className="size-4" aria-hidden />
          <span className="install-label-normal">{ur ? "ایپ انسٹال کریں" : "Install App"}</span>
          <span className="install-label-reinstall">{ur ? "دوبارہ انسٹال کریں" : "Reinstall"}</span>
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
