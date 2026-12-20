import { useEffect, useState } from "react";
import { useLangPref } from "@/lib/zakat/useLangPref";

const DISMISS_KEY = "reinstall-banner-logo-v3-dismissed";

/**
 * Shown only inside the installed app (standalone display mode): older
 * installs keep the old logo because Android caches it at install time,
 * so the only way to get the new logo is to reinstall from the website.
 * Fixed positioning keeps it out of the layout flow (no layout shift).
 */
export function ReinstallBanner() {
  const { lang } = useLangPref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const standalone =
        window.matchMedia("(display-mode: standalone)").matches ||
        (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
      if (standalone && !localStorage.getItem(DISMISS_KEY)) setVisible(true);
    } catch {
      /* storage/matchMedia unavailable — stay hidden */
    }
  }, []);

  if (!visible) return null;

  const urdu = lang === "ur";
  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      role="note"
      className="no-print fixed inset-x-3 bottom-3 z-50 flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-sm text-primary-foreground shadow-lg"
    >
      <p className="flex-1 leading-relaxed">
        {urdu
          ? "نیا لوگو آ گیا ہے۔ اسے پانے کے لیے ایپ حذف کر کے ویب سائٹ سے دوبارہ انسٹال کریں۔"
          : "A new logo is here. To get it, delete the app and reinstall it from the website."}
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label={urdu ? "بند کریں" : "Dismiss"}
        className="shrink-0 rounded-md px-2 py-1 text-lg leading-none opacity-90 hover:opacity-100"
      >
        ×
      </button>
    </div>
  );
}
