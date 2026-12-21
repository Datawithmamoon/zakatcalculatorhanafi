import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  Coins,
  Contrast,
  Globe,
  HandCoins,
  Menu,
  Moon,
  Scale,
  Sprout,
  Sun,
  Users,
  Wheat,
  X,
} from "lucide-react";
import { useZakat } from "./context";
import { Button } from "@/components/ui/button";
import { InstallAppButton } from "@/components/home/InstallAppButton";

/**
 * Header for the Zakat wizard page. Carries the same calculators menu and
 * install button as PublicShell (used by every other page) so navigation
 * is consistent, while keeping the wizard-only controls (language, high
 * contrast, theme) that PublicShell does not have.
 */
export function AppHeader() {
  const { t, lang, setLang, dark, setDark, highContrast, setHighContrast } = useZakat();
  const urdu = lang === "ur";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [calcDropdownOpen, setCalcDropdownOpen] = useState(false);

  const calculators = [
    { to: "/zakat-calculator", title: urdu ? "زکوٰۃ کیلکیولیٹر" : "Zakat Calculator", icon: Coins },
    { to: "/haq-mehr-calculator", title: urdu ? "حقِ مہر کیلکیولیٹر" : "Haq Mehr Calculator", icon: Scale },
    { to: "/fitrana-calculator", title: urdu ? "فطرانہ کیلکیولیٹر" : "Fitrana Calculator", icon: HandCoins },
    { to: "/ushr-calculator", title: urdu ? "عشر کیلکیولیٹر" : "Ushr Calculator", icon: Wheat },
    { to: "/inheritance-calculator", title: urdu ? "وراثت کیلکیولیٹر" : "Inheritance Calculator", icon: Users },
    { to: "/masarif-e-zakat", title: urdu ? "مصارفِ زکوٰۃ و اہلیت" : "Zakat Eligibility", icon: Sprout },
  ] as const;

  return (
    <header className="no-print gradient-emerald text-primary-foreground">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <div className="flex items-center gap-3">
          <img
            src="/icon-192.png?v=3.0"
            alt="Zakat Calculator Hanafi"
            width={40}
            height={40}
            decoding="async"
            className="size-10 rounded-xl object-contain shadow-sm bg-white/10 p-0.5"
          />
          <div>
            <p className="text-base font-semibold leading-tight">{t.appName}</p>
            <p className="text-xs opacity-85">{t.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          {/* Calculators menu (desktop), same as PublicShell */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setCalcDropdownOpen(!calcDropdownOpen)}
              onBlur={() => setTimeout(() => setCalcDropdownOpen(false), 200)}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-white/10"
            >
              <span>{urdu ? "کیلکیولیٹرز" : "Calculators"}</span>
              <ChevronDown className={`size-4 transition-transform duration-200 ${calcDropdownOpen ? "rotate-180" : ""}`} />
            </button>
            {calcDropdownOpen && (
              <div
                className={`absolute ${urdu ? "left-0 text-right" : "right-0 text-left"} z-50 mt-2 w-64 rounded-2xl border border-border/80 bg-card/95 p-2 text-foreground shadow-2xl ring-1 ring-black/5 backdrop-blur-2xl`}
              >
                {calculators.map((calc) => {
                  const Icon = calc.icon;
                  return (
                    <Link
                      key={calc.to}
                      to={calc.to}
                      onClick={() => setCalcDropdownOpen(false)}
                      className="flex items-center gap-3 rounded-lg p-2.5 transition hover:bg-muted"
                    >
                      <span className="rounded-md bg-primary/10 p-1.5 text-primary">
                        <Icon className="size-4" />
                      </span>
                      <span className="text-sm font-semibold">{calc.title}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
          <InstallAppButton lang={lang} variant="header" />
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setLang(lang === "en" ? "ur" : "en")}
            aria-label="Switch language"
          >
            <Globe className="size-4" aria-hidden />
            <span className={lang === "en" ? "font-urdu" : ""}>{t.labels.language}</span>
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={() => setHighContrast(!highContrast)}
            aria-pressed={highContrast}
            aria-label="High contrast mode"
          >
            <Contrast className="size-4" aria-hidden />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={() => setDark(!dark)}
            aria-pressed={dark}
            aria-label={t.labels.theme}
          >
            {dark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
          </Button>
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

      {/* Mobile menu, same calculators list as PublicShell */}
      {mobileMenuOpen && (
        <div className="border-t border-white/15 px-4 py-4 text-primary-foreground shadow-lg md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            <div className="px-3 pb-1 pt-1 text-xs font-semibold text-primary-foreground/75">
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
            <div className="my-1 border-t border-white/10 pt-1">
              <InstallAppButton lang={lang} variant="menu" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
