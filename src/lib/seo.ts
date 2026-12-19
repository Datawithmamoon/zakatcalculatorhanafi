export const SITE = "https://zakatcalculatorhanafi.lovable.app";

/** Canonical + hreflang links for a page that exists in English and Urdu. */
export function alternateLinks(path: string, urdu = false) {
  const enPath = path === "/" ? "/" : path;
  const urPath = path === "/" ? "/ur" : `/ur${path}`;
  return [
    { rel: "canonical", href: `${SITE}${urdu ? urPath : enPath}` },
    { rel: "alternate", hrefLang: "en", href: `${SITE}${enPath}` },
    { rel: "alternate", hrefLang: "ur", href: `${SITE}${urPath}` },
    { rel: "alternate", hrefLang: "x-default", href: `${SITE}${enPath}` },
  ];
}
