import { useEffect, useRef, useState, type ReactNode } from "react";
import { Download, Loader2, MessageCircle, Printer, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { Button } from "@/components/ui/button";
import { saveBlob, shareContent, printOrFallback } from "@/lib/platform";

const stamp = () => new Date().toISOString().slice(0, 10);

/**
 * Renders the report element to a multi-page A4 PDF. The element is captured as an
 * image (so Urdu/Arabic shaping and RTL match the screen exactly) and split at blank
 * rows so lines of text are never cut between pages.
 */
async function buildPdf(el: HTMLElement, title: string): Promise<Blob> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import("html2canvas-pro"),
    import("jspdf"),
  ]);
  // The receipt header (with the logo) is hidden on screen; make sure the
  // image has actually loaded before it is captured into the PDF.
  await Promise.all(
    Array.from(el.querySelectorAll("img")).map((img) =>
      img.complete ? Promise.resolve() : img.decode().catch(() => undefined),
    ),
  );
  const canvas = await html2canvas(el, {
    scale: 2,
    backgroundColor: "#ffffff",
    windowWidth: 900,
    useCORS: true,
    onclone: (doc, clone) => {
      // A receipt is always light, even when the app is in dark mode.
      doc.documentElement.classList.remove("dark");
      // html2canvas passes the cloned report element as the second argument.
      // (Querying the cloned document for a marker attribute that was never
      // set made this whole block silently do nothing, so the PDF missed the
      // receipt header/footer and kept screen-only elements.)
      clone.style.width = "780px";
      clone.style.padding = "18px";
      clone.style.background = "#ffffff";
      clone.style.color = "#111111";
      if (clone.dir === "rtl") {
        // Nastaliq needs its font and tall line-height in the capture too,
        // otherwise Urdu text is clipped in the PDF unlike print.
        clone.style.fontFamily = '"Noto Nastaliq Urdu", "Jameel Noori Nastaleeq", serif';
        clone.style.lineHeight = "2.1";
        clone.querySelectorAll<HTMLElement>("*").forEach((h) => {
          h.style.lineHeight = "2.1";
          h.style.overflow = "visible";
        });
      }
      clone.querySelectorAll<HTMLElement>(".report-header").forEach((h) => (h.style.display = "flex"));
      // The logo file is 2000x2000; pin it to 64px in the clone or
      // html2canvas can capture it at natural size and blow up the receipt.
      clone.querySelectorAll<HTMLImageElement>(".report-header img").forEach((img) => {
        img.style.width = "64px";
        img.style.height = "64px";
        img.style.maxWidth = "64px";
        img.style.maxHeight = "64px";
        img.style.objectFit = "contain";
      });
      clone.querySelectorAll<HTMLElement>(".report-footer, .print-only").forEach(
        (h) => (h.style.display = "block"),
      );
      clone.querySelectorAll<HTMLElement>(".overflow-x-auto").forEach((h) => (h.style.overflow = "visible"));
      clone.querySelectorAll<HTMLElement>(".no-print").forEach((h) => (h.style.display = "none"));
      clone
        .querySelectorAll<HTMLElement>("button, select, input, textarea")
        .forEach((h) => (h.style.display = "none"));
      clone.querySelectorAll<HTMLElement>("section").forEach((h) => (h.style.boxShadow = "none"));
    },
  });

  const pdf = new jsPDF({ unit: "pt", format: "a4" });
  pdf.setProperties({ title, author: "Zakat Calculator Hanafi" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const margin = 28;
  const contentW = pageW - margin * 2;
  const contentH = pageH - margin * 2 - 14;
  const ratio = canvas.width / contentW;
  const sliceMax = Math.floor(contentH * ratio);
  const ctx = canvas.getContext("2d");

  const isBlankRow = (y: number) => {
    if (!ctx) return true;
    const row = ctx.getImageData(0, y, canvas.width, 1).data;
    for (let i = 0; i < row.length; i += 16) {
      if (row[i]! < 235 || row[i + 1]! < 235 || row[i + 2]! < 235) return false;
    }
    return true;
  };

  // Auto-fit: a receipt only slightly taller than one page is scaled onto a
  // single page instead of spilling its last line or two onto a near-blank
  // second page.
  if (canvas.height <= sliceMax * 1.28) {
    const h = Math.min(contentH, canvas.height / ratio);
    pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", margin, margin, contentW, h);
    pdf.setFontSize(8);
    pdf.setTextColor(140);
    pdf.text("1 / 1", pageW - margin, pageH - 14, { align: "right" });
    return pdf.output("blob") as Blob;
  }

  const slices: Array<[number, number]> = [];
  let y = 0;
  while (y < canvas.height) {
    let end = Math.min(y + sliceMax, canvas.height);
    if (end < canvas.height) {
      const floor = end - Math.floor(sliceMax * 0.3);
      for (let t = end; t > floor; t -= 2) {
        if (isBlankRow(t)) {
          end = t;
          break;
        }
      }
    }
    slices.push([y, end]);
    y = end;
  }

  slices.forEach(([from, to], i) => {
    if (i > 0) pdf.addPage();
    const part = document.createElement("canvas");
    part.width = canvas.width;
    part.height = to - from;
    part.getContext("2d")?.drawImage(canvas, 0, from, canvas.width, to - from, 0, 0, canvas.width, to - from);
    pdf.addImage(part.toDataURL("image/jpeg", 0.92), "JPEG", margin, margin, contentW, (to - from) / ratio);
    pdf.setFontSize(8);
    pdf.setTextColor(140);
    pdf.text(`${i + 1} / ${slices.length}`, pageW - margin, pageH - 14, { align: "right" });
  });
  return pdf.output("blob") as Blob;
}

export function ReportArea({
  title,
  filename,
  shareText,
  ur,
  children,
}: {
  title: string;
  filename: string;
  shareText: string;
  ur: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState<null | "pdf" | "share">(null);
  const [generatedAt, setGeneratedAt] = useState("");

  const refreshStamp = () =>
    setGeneratedAt(
      new Intl.DateTimeFormat(ur ? "ur-PK-u-nu-latn" : "en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date()),
    );

  useEffect(refreshStamp, [ur]);

  const pdf = async () => {
    if (!ref.current) throw new Error("no report");
    refreshStamp();
    // Let the fresh date render before the receipt is captured.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    return buildPdf(ref.current, title);
  };

  const download = async () => {
    setBusy("pdf");
    try {
      await saveBlob(`${filename}-${stamp()}.pdf`, await pdf());
      toast.success(ur ? "پی ڈی ایف تیار ہے" : "PDF downloaded");
    } catch {
      toast.error(ur ? "پی ڈی ایف نہیں بن سکی" : "Could not create the PDF");
    } finally {
      setBusy(null);
    }
  };

  const print = () =>
    printOrFallback(async () => {
      await saveBlob(`${filename}-${stamp()}.pdf`, await pdf());
    });

  const doPrint = async () => {
    refreshStamp();
    document.body.classList.add("printing-report");
    ref.current?.classList.add("report-target");
    const cleanup = () => {
      document.body.classList.remove("printing-report");
      ref.current?.classList.remove("report-target");
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    await print();
    setTimeout(cleanup, 1500);
  };

  const shareOnWhatsApp = () => {
    // Only the page link and a generic line are shared, never the
    // user's own figures or result.
    const text = ur
      ? `زکوٰۃ کیلکیولیٹر حنفی — حنفی مسلک کے مطابق زکوٰۃ، فطرانہ، عشر اور وراثت کا حساب اردو میں: ${window.location.href}`
      : `Zakat Calculator Hanafi — calculate Zakat, Fitrana, Ushr and inheritance by Hanafi fiqh: ${window.location.href}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const share = async () => {
    setBusy("share");
    try {
      const outcome = await shareContent({
        title,
        text: shareText,
        file: { filename: `${filename}-${stamp()}.pdf`, blob: await pdf() },
      });
      if (outcome === "copied") toast.success(ur ? "کاپی ہو گیا" : "Copied to clipboard");
    } catch {
      toast.error(ur ? "شیئر نہیں ہو سکا" : "Could not share");
    } finally {
      setBusy(null);
    }
  };

  return (
    <>
      <div ref={ref} data-report-clone dir={ur ? "rtl" : "ltr"} className="space-y-4">
        <div className="report-header mb-4 hidden items-center gap-4 border-b-2 border-primary/30 pb-4">
          <img
            src="/logo.webp"
            alt={ur ? "زکوٰۃ کیلکیولیٹر حنفی" : "Zakat Calculator Hanafi"}
            width={64}
            height={64}
            style={{ width: "64px", height: "64px", maxWidth: "64px", maxHeight: "64px" }}
            className="size-16 shrink-0 rounded-xl object-contain"
          />
          <div className="min-w-0 flex-1">
            <p className="text-xl font-bold leading-tight text-foreground">
              {ur ? "زکوٰۃ کیلکیولیٹر حنفی" : "Zakat Calculator Hanafi"}
            </p>
            <p className="text-base font-semibold text-primary">{title}</p>
            <p className="text-xs text-muted-foreground">
              {generatedAt ? (
                <span className="block">
                  <bdi>{generatedAt}</bdi>
                </span>
              ) : null}
              <span className="block" dir="ltr">
                zakatcalculatorhanafi.lovable.app
              </span>
            </p>
          </div>
          <p className="shrink-0 rounded-full border border-primary bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">
            {ur ? "نتیجے کی رسید" : "Result receipt"}
          </p>
        </div>
        {children}
        <div className="report-footer hidden border-t pt-3 text-xs leading-relaxed text-muted-foreground">
          <p>
            {ur
              ? "یہ نتیجہ فقہِ حنفی کے مطابق رہنمائی کے لیے ہے۔ پیچیدہ صورت میں کسی مستند مفتی صاحب سے رجوع کریں۔"
              : "This result follows Hanafi jurisprudence and is provided for guidance only. For complex situations, please consult a qualified Mufti."}
          </p>
          <p className="mt-1 font-medium text-foreground">
            <span className="block">
              <bdi>{ur ? "زکوٰۃ کیلکیولیٹر حنفی" : "Zakat Calculator Hanafi"}</bdi>
            </span>
            <span className="block" dir="ltr">
              zakatcalculatorhanafi.lovable.app
            </span>
          </p>
        </div>
      </div>

      <div className="no-print mt-4 flex flex-wrap gap-3">
        <Button className="min-h-11" onClick={doPrint}>
          <Printer className="size-4" aria-hidden /> {ur ? "پرنٹ" : "Print"}
        </Button>
        <Button className="min-h-11" variant="secondary" onClick={download} disabled={busy !== null}>
          {busy === "pdf" ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" aria-hidden />}
          {ur ? "پی ڈی ایف ڈاؤن لوڈ" : "Download PDF"}
        </Button>
        <Button
          className="min-h-11 bg-[#25D366] text-white hover:bg-[#1eb857]"
          onClick={shareOnWhatsApp}
        >
          <MessageCircle className="size-4" aria-hidden />
          {ur ? "واٹس ایپ پر شیئر کریں" : "Share on WhatsApp"}
        </Button>
        <Button className="min-h-11" variant="secondary" onClick={share} disabled={busy !== null}>
          {busy === "share" ? <Loader2 className="size-4 animate-spin" /> : <Share2 className="size-4" aria-hidden />}
          {ur ? "شیئر کریں" : "Share result"}
        </Button>
      </div>
      <Toaster />
    </>
  );
}
