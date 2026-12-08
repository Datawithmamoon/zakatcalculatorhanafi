import { useState, useEffect } from "react";
import { Bell, X, Check } from "lucide-react";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { supabase } from "@/integrations/supabase/client";

export function NotificationPrompt() {
  const { lang } = useLangPref();
  const urdu = lang === "ur";
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "granted" | "denied">("idle");

  useEffect(() => {
    // چیک کریں کہ کیا براؤزر نوٹیفکیشن سپورٹ کرتا ہے
    if (typeof window === "undefined" || !("Notification" in window)) {
      return;
    }

    // اگر صارف پہلے ہی اجازت دے چکا ہے یا مسترد کر چکا ہے
    if (Notification.permission === "granted" || Notification.permission === "denied") {
      return;
    }

    // اگر صارف نے پہلے "بعد میں" پر کلک کیا تھا (2 دن تک دوبارہ نہ پوچھے)
    const dismissedAt = localStorage.getItem("zakat_notification_dismissed");
    if (dismissedAt) {
      const days = (Date.now() - parseInt(dismissedAt, 10)) / (1000 * 60 * 60 * 24);
      if (days < 2) return;
    }

    // 2 سیکنڈ کی تاخیر کے بعد بینر دکھائیں تاکہ پیج پہلے پرسکون طریقے سے لوڈ ہو جائے
    const timer = setTimeout(() => setShow(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setShow(false);
    localStorage.setItem("zakat_notification_dismissed", Date.now().toString());
  };

  const handleSubscribe = async () => {
    if (!("Notification" in window) || !("serviceWorker" in navigator)) {
      alert(urdu ? "آپ کا براؤزر نوٹیفکیشن سپورٹ نہیں کرتا۔" : "Browser does not support notifications.");
      return;
    }

    setStatus("loading");

    try {
      const permission = await Notification.requestPermission();

      if (permission === "granted") {
        setStatus("granted");

        // سروس ورکر رجسٹر کریں
        const registration = await navigator.serviceWorker.register("/sw.js");
        await navigator.serviceWorker.ready;

        // ایک فوری خوش آمدید کا ٹیسٹ نوٹیفکیشن دکھائیں
        registration.showNotification(
          urdu ? "زکوٰۃ کیلکولیٹر حنفی — شکریہ!" : "Zakat Calculator Hanafi — Welcome!",
          {
            body: urdu 
              ? "نوٹیفکیشن کامیابی سے آن ہو چکے ہیں۔ اب آپ کو سونے چاندی کے ریٹس اور زکوٰۃ کی اپڈیٹس ملتی رہیں گی۔" 
              : "Notifications enabled! You will now receive gold, silver and Zakat updates.",
            icon: "/icon-192.png?v=2.0",
            badge: "/favicon.png?v=2.0",
            dir: urdu ? "rtl" : "ltr",
            lang: urdu ? "ur" : "en",
          }
        );

        // سبسکرپشن ڈیٹا ڈیٹابیس میں محفوظ کرنے کی کوشش
        try {
          const sub = await registration.pushManager.getSubscription();
          if (sub) {
            await (supabase.from as any)("push_subscriptions").upsert({
              endpoint: sub.endpoint,
              p256dh: sub.toJSON().keys?.["p256dh"] || null,
              auth: sub.toJSON().keys?.["auth"] || null,
              user_agent: navigator.userAgent,
              updated_at: new Date().toISOString(),
            }, { onConflict: "endpoint" });
          }
        } catch (_) {
          // اگر ابھی ڈیٹابیس کا اگلا مرحلہ باقی ہو تو بھی ایپ نہ رکے
        }

        // 1.5 سیکنڈ بعد بینر خود بند کر دیں
        setTimeout(() => setShow(false), 1500);
      } else {
        setStatus("denied");
        setShow(false);
      }
    } catch (err) {
      console.error("Notification permission error:", err);
      setStatus("idle");
    }
  };

  if (!show) return null;

  return (
    <div
      dir={urdu ? "rtl" : "ltr"}
      className="fixed bottom-4 inset-x-4 z-50 mx-auto max-w-lg animate-in fade-in slide-in-from-bottom-5 duration-300"
    >
      <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-card/95 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
        <button
          onClick={handleDismiss}
          className="absolute top-3 end-3 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X className="size-4" />
        </button>

        <div className="flex items-start gap-3.5">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-md">
            <Bell className="size-5 animate-pulse" />
          </div>

          <div className="flex-1 pe-4">
            <h3 className="text-sm font-semibold text-foreground sm:text-base">
              {urdu ? "سونے، چاندی اور زکوٰۃ کے نوٹیفکیشن" : "Gold, Silver & Zakat Updates"}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {urdu
                ? "سونے و چاندی کے لائیو ریٹس، نصاب میں تبدیلی اور زکوٰۃ و رمضان کی اہم یاد دہانیاں بروقت حاصل کرنے کے لیے نوٹیفکیشن آن کریں۔"
                : "Enable notifications for live gold & silver rates, Nisab threshold changes, and important Ramadan reminders."}
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSubscribe}
                disabled={status === "loading" || status === "granted"}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-medium text-white shadow hover:bg-emerald-700 active:scale-95 transition-all disabled:opacity-50"
              >
                {status === "granted" ? (
                  <>
                    <Check className="size-3.5" />
                    <span>{urdu ? "آن ہو گئے!" : "Enabled!"}</span>
                  </>
                ) : (
                  <>
                    <Bell className="size-3.5" />
                    <span>{urdu ? "نوٹیفکیشن آن کریں" : "Allow Notifications"}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                className="rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                {urdu ? "بعد میں" : "Later"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
