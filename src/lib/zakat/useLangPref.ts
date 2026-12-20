import { useCallback, useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import type { Lang } from "./i18n";

const STORAGE_KEY = "hanafi-zakat-state-v1";
const LANG_EVENT = "hanafi-zakat-lang";

interface Stored {
  prefs?: { lang?: Lang; dark?: boolean; highContrast?: boolean };
  input?: unknown;
}

export const isUrduPath = (pathname: string) => pathname === "/ur" || pathname.startsWith("/ur/");

function read(): Lang {
  // Urdu pages live under /ur so Google can index them separately; the URL
  // decides the language there, whatever the saved preference says.
  if (typeof window !== "undefined" && isUrduPath(window.location.pathname)) return "ur";
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return "en";
    const parsed = JSON.parse(raw) as Stored;
    return parsed.prefs?.lang === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}

/**
 * Reads (and writes) the same language preference the wizard stores, so public
 * content pages stay in the language the user picked without duplicating state.
 * On /ur pages the URL decides from the first client render, matching the
 * bootstrap script that already set dir/lang before first paint, so Urdu
 * pages do not flip LTR -> RTL after hydration (layout shift).
 */
export function useLangPref() {
  // Router location is known on the server too, so /ur pages render Urdu
  // in the first server HTML instead of flashing English before hydration.
  const { pathname } = useLocation();
  const [lang, setLangState] = useState<Lang>(() => (isUrduPath(pathname) ? "ur" : "en"));

  useEffect(() => {
    setLangState(read());
    const sync = () => setLangState(read());
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync();
    };
    // Same-tab hook instances (shell + page) stay in sync via a custom event;
    // `storage` only fires in other tabs.
    window.addEventListener("storage", onStorage);
    window.addEventListener(LANG_EVENT, sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(LANG_EVENT, sync);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    // Switching language moves to the matching language URL when one exists.
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      const urdu = isUrduPath(path);
      if (next === "ur" && !urdu) {
        window.location.assign(path === "/" ? "/ur" : `/ur${path}`);
        return;
      }
      if (next === "en" && urdu) {
        window.location.assign(path === "/ur" ? "/" : path.replace(/^\/ur/, ""));
        return;
      }
    }
    setLangState(next);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as Stored) : {};
      const prefs = { ...(parsed.prefs ?? {}), lang: next };
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...parsed, prefs }));
    } catch {
      /* storage unavailable — the in-memory value still applies */
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return { lang, setLang, toggle: () => setLang(lang === "ur" ? "en" : "ur") };
}
