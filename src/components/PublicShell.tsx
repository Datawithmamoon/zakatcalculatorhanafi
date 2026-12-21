import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { 
  Menu, 
  X, 
  ChevronDown, 
  Coins, 
  Scale, 
  Wheat, 
  Sprout, 
  Users, 
  HandCoins, 
  BookOpen, 
  HelpCircle,
  Home
} from "lucide-react";
import { siteCopy } from "@/lib/zakat/i18n";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { InstallAppButton } from "@/components/home/InstallAppButton";

/** Lightweight shell for public content pages and calculators */
export function PublicShell({ children }: { children: ReactNode }) {
  const { lang, toggle } = useLangPref();
  const c = siteCopy[lang];
  const urdu = lang === "ur";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calcDropdownOpen, setCalcDropdownOpen] = useState(false);

  const calculators = [
    {
      to: "/zakat-calculator",
      title: urdu ? "زکوٰۃ کیلکیولیٹر" : "Zakat Calculator",
      desc: urdu ? "سونے، چاندی اور نقدی پر زکوٰۃ" : "Zakat on gold, cash & wealth",
      icon: Coins,
    },
    {
      to: "/haq-mehr-calculator",
      title: urdu ? "حقِ مہر کیلکیولیٹر" : "Haq Mehr Calculator",
      desc: urdu ? "چاندی کے شرعی اوزان اور ریٹ" : "Based on live silver rates",
      icon: Scale,
    },
    {
      to: "/fitrana-calculator",
      title: urdu ? "فطرانہ کیلکیولیٹر" : "Fitrana Calculator",
      desc: urdu ? "صدقۃ الفطر برائے اہل خانہ" : "Sadaqat al-Fitr for household",
      icon: HandCoins,
    },
    {
      to: "/ushr-calculator",
      title: urdu ? "عشر کیلکیولیٹر" : "Ushr Calculator",
      desc: urdu ? "زرعی پیداوار اور فصلوں کا عشر" : "Agricultural produce calculation",
      icon: Wheat,
    },
    {
      to: "/inheritance-calculator",
      title: urdu ? "وراثت کیلکیولیٹر" : "Inheritance Calculator",
      desc: urdu ? "شرعی حصص اور ترکے کی تقسیم" : "Hanafi estate & heirs distribution",
      icon: Users,
    },
    {
      to: "/masarif-e-zakat",
      title: urdu ? "مصارفِ زکوٰۃ و اہلیت" : "Zakat Eligibility",
      desc: urdu ? "زکوٰۃ لینے اور دینے کی اہلیت" : "Check eligibility & recipients",
      icon: Sprout,
    },
  ];

  return (
    <div className={`surface-pattern min-h-screen bg-background text-foreground ${urdu ? "font-urdu" : ""}`}>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/15 gradient-emerald text-primary-foreground shadow-md backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          {/* Logo */}
                    {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src="/icon-192.png?v=3.0"
              alt="Zakat Calculator Hanafi"
              width={36}
              height={36}
              decoding="async"
              className="size-9 rounded-xl object-contain shadow-sm bg-white/10 p-0.5"
            />
            <span className="text-base font-bold sm:text-lg">{c.appName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main" className="hidden md:flex items-center gap-1.5 text-sm">
            <Link 
              to="/" 
              className="flex items-center gap-1 rounded-md px-3 py-2 font-medium transition hover:bg-white/10"
            >
              <Home className="size-4" />
              <span>{urdu ? "ہوم" : "Home"}</span>
            </Link>

            {/* Calculators Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setCalcDropdownOpen(!calcDropdownOpen)}
                onBlur={() => setTimeout(() => setCalcDropdownOpen(false), 200)}
                className="flex items-center gap-1 rounded-md px-3 py-2 font-medium transition hover:bg-white/10"
              >
                <span>{urdu ? "کیلکیولیٹرز" : "Calculators"}</span>
                <ChevronDown className={`size-4 transition-transform duration-200 ${calcDropdownOpen ? "rotate-180" : ""}`} />
              </button>

               {calcDropdownOpen && (
               <div 
                  className={`absolute ${urdu ? "right-0 text-right" : "left-0 text-left"} mt-2 w-72 rounded-2xl border border-border/80 bg-card/95 p-2 text-foreground shadow-2xl ring-1 ring-black/5 backdrop-blur-2xl`}
                >
                  {calculators.map((calc) => {
                    const Icon = calc.icon;
                    return (
                      <Link
                        key={calc.to}
                        to={calc.to}
                        onClick={() => setCalcDropdownOpen(false)}
                        className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-muted"
                      >
                        <div className="mt-0.5 rounded-md bg-primary/10 p-1.5 text-primary">
                          <Icon className="size-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{calc.title}</div>
                          <div className="text-xs text-muted-foreground">{calc.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            <Link 
              to="/guide" 
              className="flex items-center gap-1 rounded-md px-3 py-2 font-medium transition hover:bg-white/10"
            >
              <BookOpen className="size-4" />
              <span>{c.navGuide}</span>
            </Link>

            <Link 
              to="/faq" 
              className="flex items-center gap-1 rounded-md px-3 py-2 font-medium transition hover:bg-white/10"
            >
              <HelpCircle className="size-4" />
              <span>{c.navFaq}</span>
            </Link>
          </nav>

          {/* Controls: Language switch & Mobile toggle */}
          <div className="flex items-center gap-2">
            <InstallAppButton lang={lang} variant="header" />
            <button
              type="button"
              onClick={toggle}
              className="rounded-lg border border-primary-foreground/30 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide transition hover:bg-white/20 sm:text-sm"
              aria-label="Switch language"
            >
              {c.switchLang}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-1.5 text-primary-foreground hover:bg-white/10 md:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

       {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
           <div className="border-t border-white/15 gradient-emerald px-4 py-4 text-primary-foreground md:hidden shadow-lg backdrop-blur-md">
            <div className="flex flex-col gap-1 text-sm font-medium">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 hover:bg-white/10"
              >
                <Home className="size-4" />
                <span>{urdu ? "ہوم پیج" : "Home"}</span>
              </Link>

              <div className="my-1 border-t border-white/10 pt-2 pb-1 text-xs font-semibold text-primary-foreground/75 px-3">
                {urdu ? "اسلامی کیلکیولیٹرز" : "Islamic Calculators"}
              </div>

              {calculators.map((calc) => {
                const Icon = calc.icon;
                return (
                  <Link
                    key={calc.to}
                    to={calc.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-white/10"
                  >
                    <Icon className="size-4 opacity-90" />
                    <span>{calc.title}</span>
                  </Link>
                );
              })}

              <div className="my-1 border-t border-white/10 pt-2 pb-1 text-xs font-semibold text-primary-foreground/75 px-3">
                {urdu ? "رہنمائی اور معلومات" : "Information"}
              </div>

              <Link
                to="/guide"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-white/10"
              >
                <BookOpen className="size-4" />
                <span>{c.navGuide}</span>
              </Link>
              <Link
                to="/faq"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 hover:bg-white/10"
              >
                <HelpCircle className="size-4" />
                <span>{c.navFaq}</span>
              </Link>
              <div className="my-1 border-t border-white/10 pt-1">
                <InstallAppButton lang={lang} variant="menu" />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-8">{children}</main>

      {/* Footer */}
      <footer className="mx-auto max-w-4xl border-t border-border/40 px-4 py-8 text-center text-xs text-muted-foreground">
        <nav
          aria-label="Footer"
          className="mb-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm"
        >
          <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
            {c.privacy}
          </Link>
          <Link to="/terms" className="text-primary underline-offset-4 hover:underline">
            {c.terms}
          </Link>
          <Link to="/disclaimer" className="text-primary underline-offset-4 hover:underline">
            {c.disclaimerLink}
          </Link>
        </nav>
        <p className="mt-2">{c.footerNote}</p>
        <p className="mt-1 font-medium">Developed by Muhammad Mamoon Raza bin Qari Muhammad Shahid Hussain</p>
        <p className="mt-1.5">
  <span className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
    Version 2.0
  </span>
</p>
      </footer>
    </div>
  );
}

/**
 * Wraps prose that only exists in English so it keeps LTR direction and
 * alignment even while the shell is in Urdu (RTL) mode.
 */
export function EnglishBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div dir="ltr" className={`text-left font-sans ${className}`}>
      {children}
    </div>
  );
}
