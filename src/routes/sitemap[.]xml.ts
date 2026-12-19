import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

const BASE_URL = "https://zakatcalculatorhanafi.lovable.app";
const LAST_MOD = "2026-12-19";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  /** True when the page exists in both English and Urdu (/ur/...). */
  bilingual?: boolean;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "daily", priority: "1.0", bilingual: true },
          { path: "/zakat-calculator", changefreq: "daily", priority: "1.0", bilingual: true },
          { path: "/haq-mehr-calculator", changefreq: "daily", priority: "0.9", bilingual: true },
          { path: "/fitrana-calculator", changefreq: "daily", priority: "0.9", bilingual: true },
          { path: "/ushr-calculator", changefreq: "daily", priority: "0.9", bilingual: true },
          { path: "/inheritance-calculator", changefreq: "daily", priority: "0.9", bilingual: true },
          { path: "/masarif-e-zakat", changefreq: "monthly", priority: "0.8", bilingual: true },
          { path: "/guide", changefreq: "monthly", priority: "0.8", bilingual: true },
          { path: "/faq", changefreq: "monthly", priority: "0.8", bilingual: true },
          { path: "/privacy", changefreq: "yearly", priority: "0.3" },
          { path: "/terms", changefreq: "yearly", priority: "0.3" },
          { path: "/disclaimer", changefreq: "yearly", priority: "0.3" },
        ];

        const urPath = (path: string) => (path === "/" ? "/ur" : `/ur${path}`);

        const urlBlock = (e: SitemapEntry, path: string) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${path}</loc>`,
            `    <lastmod>${LAST_MOD}</lastmod>`,
            e.bilingual
              ? `    <xhtml:link rel="alternate" hreflang="en" href="${BASE_URL}${e.path}"/>`
              : null,
            e.bilingual
              ? `    <xhtml:link rel="alternate" hreflang="ur" href="${BASE_URL}${urPath(e.path)}"/>`
              : null,
            e.bilingual
              ? `    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE_URL}${e.path}"/>`
              : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n");

        const urls = entries.flatMap((e) =>
          e.bilingual ? [urlBlock(e, e.path), urlBlock(e, urPath(e.path))] : [urlBlock(e, e.path)],
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
