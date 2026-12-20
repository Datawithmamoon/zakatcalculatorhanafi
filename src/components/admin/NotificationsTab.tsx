import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Bell, Send, Users, Sparkles, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function NotificationsTab() {
  const [title, setTitle] = useState("سونے چاندی کے تازہ ریٹس اور نصاب");
  const [message, setMessage] = useState("آج کے تازہ ترین ریٹس اپڈیٹ ہو چکے ہیں۔ زکوٰۃ کا درست شرعی حساب کریں۔");
  const [url, setUrl] = useState("/zakat-calculator");
  const [subscribersCount, setSubscribersCount] = useState<number | null>(null);
  const [sending, setSending] = useState(false);

  // رجسٹرڈ سبسکرائبرز کی تعداد چیک کرنا
  useEffect(() => {
    async function fetchCount() {
      try {
        const { count, error } = await (supabase.from as any)("push_subscriptions")
          .select("*", { count: "exact", head: true });
        if (!error && count !== null) {
          setSubscribersCount(count);
        }
      } catch (_) {
        setSubscribersCount(0);
      }
    }
    fetchCount();
  }, []);

  // فوری ٹیسٹ نوٹیفکیشن ایڈمن کے اپنے براؤزر پر
  const handleTestNotification = async () => {
    if (!("Notification" in window)) {
      toast.error("آپ کا براؤزر نوٹیفکیشن سپورٹ نہیں کرتا۔");
      return;
    }
    if (Notification.permission !== "granted") {
      const p = await Notification.requestPermission();
      if (p !== "granted") {
        toast.error("براہ کرم پہلے براؤزر میں نوٹیفکیشن کی اجازت دیں۔");
        return;
      }
    }

    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.ready;
      reg.showNotification(title || "Zakat Calculator Hanafi", {
        body: message,
        icon: "/icon-192.png?v=3.0",
        badge: "/favicon.png?v=3.0",
        dir: "rtl",
        lang: "ur",
        data: { url: url || "/" },
      });
      toast.success("ٹیسٹ نوٹیفکیشن آپ کے براؤزر پر بھیج دیا گیا ہے!");
    }
  };

  // تمام سبسکرائبرز کو نوٹیفکیشن بھیجنا
  const handleSendToAll = async () => {
    if (!title.trim() || !message.trim()) {
      toast.error("عنوان اور پیغام دونوں درج کرنا ضروری ہے۔");
      return;
    }

    setSending(true);
    try {
      // سرور سے تمام سبسکرائبرز کو بھیجنے کا نظام ابھی منسلک نہیں ہے؛
      // کامیابی کا جھوٹا تاثر دینے کے بجائے صرف اپنے براؤزر پر ٹیسٹ دکھائیں۔
      await handleTestNotification();
      toast.warning(
        "یہ صرف آپ کے اپنے براؤزر کا ٹیسٹ تھا۔ تمام سبسکرائبرز کو بھیجنے کا سرور نظام ابھی فعال نہیں ہے۔",
      );
    } catch (err: any) {
      toast.error(err?.message || "نوٹیفکیشن بھیجنے میں خرابی پیش آئی۔");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* اوپر کا معلوماتی بینر */}
      <div className="flex flex-col gap-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow">
            <Bell className="size-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">ویب پش نوٹیفکیشن سسٹم (Version 2.0)</h3>
            <p className="text-xs text-muted-foreground">فی الحال صرف اپنے براؤزر پر ٹیسٹ ممکن ہے؛ تمام سبسکرائبرز کو سرور سے بھیجنا ابھی فعال نہیں</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-background px-3 py-1.5 border shadow-sm">
          <Users className="size-4 text-emerald-600" />
          <span className="text-xs font-medium text-muted-foreground">کل سبسکرائبرز:</span>
          <span className="text-sm font-bold text-foreground">{subscribersCount ?? 0}</span>
        </div>
      </div>

      {/* نوٹیفکیشن فارم */}
      <div className="rounded-xl border bg-card p-5 shadow-sm space-y-4 text-start">
        <div className="space-y-1.5">
          <Label htmlFor="notif-title">عنوان (Title)</Label>
          <Input
            id="notif-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثلاً: سونے کے ریٹس میں نمایاں تبدیلی"
            className="min-h-11"
            dir="auto"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notif-msg">پیغام (Message)</Label>
          <Textarea
            id="notif-msg"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="مثلاً: آج کے سونے اور چاندی کے ریٹس اپڈیٹ ہو چکے ہیں۔ زکوٰۃ کا درست شرعی حساب کریں۔"
            dir="auto"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="notif-url">کلک پر کھلنے والا لنک (Target Page)</Label>
          <Input
            id="notif-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="/zakat-calculator"
            className="min-h-11 font-mono text-xs"
          />
        </div>

        {/* فوری ٹیمپلیٹس */}
        <div className="space-y-1.5 pt-2">
          <Label className="text-xs text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-amber-500" /> فوری تیار عنوانات منتخب کریں:
          </Label>
          <div className="flex flex-wrap gap-2">
            {[
              { t: "سونے چاندی کے تازہ ریٹس اور نصاب", u: "/zakat-calculator" },
              { t: "رمضان المبارک اور زکوٰۃ کی ادائیگی", u: "/zakat-calculator" },
              { t: "صدقۃ الفطر (فطرانہ) کا حساب", u: "/fitrana-calculator" },
              { t: "زرعی پیداوار پر عشر کا حساب", u: "/ushr-calculator" },
            ].map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setTitle(item.t);
                  setUrl(item.u);
                }}
                className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs hover:border-emerald-500 hover:text-emerald-600 transition-colors"
              >
                {item.t}
              </button>
            ))}
          </div>
        </div>

        {/* ایکشن بٹن */}
        <div className="flex flex-wrap items-center gap-3 pt-4 border-t">
          <Button
            type="button"
            onClick={handleSendToAll}
            disabled={sending}
            className="min-h-11 bg-emerald-600 hover:bg-emerald-700 text-white gap-2 font-medium"
          >
            <Send className="size-4" />
            {sending ? "ٹیسٹ ہو رہا ہے..." : "اپنے براؤزر پر آزمائیں (تمام کو نہیں)"}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleTestNotification}
            className="min-h-11 gap-2"
          >
            <CheckCircle2 className="size-4 text-emerald-600" />
            اپنے براؤزر پر ٹیسٹ کریں
          </Button>
        </div>
      </div>
    </div>
  );
}
