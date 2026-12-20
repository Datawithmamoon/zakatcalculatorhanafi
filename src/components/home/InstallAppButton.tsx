import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallAppButton({ lang }: { lang: "en" | "ur" }) {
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

  return (
    <div className="mt-4 rounded-xl border border-primary/25 bg-card p-3 shadow-soft">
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
          <p className="flex-1 leading-relaxed">
            {ios
              ? ur ? "سفاری میں نیچے Share بٹن دبائیں، پھر \"Add to Home Screen\" منتخب کریں۔" : "In Safari, tap the Share button, then choose \"Add to Home Screen\"."
              : ur ? "براؤزر مینو (⋮) کھولیں اور \"Install app\" یا \"Add to Home screen\" منتخب کریں۔" : "Open the browser menu (⋮) and choose \"Install app\" or \"Add to Home screen\"."}
          </p>
          <button type="button" onClick={() => setHelp(false)} className="flex size-9 items-center justify-center" aria-label={ur ? "بند کریں" : "Close"}><X className="size-4" aria-hidden /></button>
        </div>
      )}
    </div>
  );
}
