import { createFileRoute, Link } from "@tanstack/react-router";
import { alternateLinks } from "@/lib/seo";
import { PublicShell } from "@/components/PublicShell";
import { pageCopy } from "@/lib/zakat/i18n";
import { useLangPref } from "@/lib/zakat/useLangPref";
import { getPublicEdu, type PublicEdu } from "@/lib/public-content.functions";

const SITE = "https://zakatcalculatorhanafi.lovable.app";
const title = "Hanafi Zakat Guide — Zakatable Assets, Liabilities & Nisab";
const description =
  "Learn which assets are Zakatable under Hanafi fiqh, what counts as Hajat-e-Asliyah, which liabilities are deductible, and how Nisab and Hawl are applied.";

export const Route = createFileRoute("/guide")({
  loader: async () => ({ items: await getPublicEdu() }),
  head: ({ loaderData }) => {
    const items = (loaderData?.items ?? []) as PublicEdu[];
    return {
            meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${SITE}/guide` },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { property: "og:image", content: `${SITE}/logo.webp` },
        { name: "twitter:image", content: `${SITE}/logo.webp` },
      ],
      links: alternateLinks("/guide"),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title,
            description,
            inLanguage: "en",
            mainEntityOfPage: `${SITE}/guide`,
            articleSection: items.map((i: PublicEdu) => i.title_en),
            author: { "@type": "Organization", name: "Zakat Calculator Hanafi", url: SITE },
            publisher: { "@type": "Organization", name: "Zakat Calculator Hanafi", url: SITE, logo: `${SITE}/logo.webp` },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Guide", item: `${SITE}/guide` },
            ],
          }),
        },
      ],
    };
  },
  component: GuidePage,
});

function GuidePage() {
  const { items } = Route.useLoaderData() as { items: PublicEdu[] };
  return <GuidePageContent items={items} />;
}

export function GuidePageContent({ items }: { items: PublicEdu[] }) {
  const { lang } = useLangPref();
  const c = pageCopy[lang];

  return (
    <PublicShell>
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Link to="/" className="transition-colors hover:text-primary">
          {lang === "ur" ? "ہوم" : "Home"}
        </Link>
        <span className="opacity-60">/</span>
        <span className="font-medium text-foreground">
          {lang === "ur" ? "رہنمائی" : "Guide"}
        </span>
      </nav>
      <h1 className="text-2xl font-semibold text-foreground">{c.guideTitle}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{c.guideIntro}</p>

      {items.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">{c.empty}</p>
      ) : (
        <>
          <nav aria-label={c.onThisPage} className="mt-6 rounded-xl border bg-card p-4">
            <ul className="space-y-1 text-sm">
              {items.map((i) => (
                <li key={i.id}>
                  <a href={`#${i.slug}`} className="text-primary underline underline-offset-4">
                    {i.title_en}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 space-y-10">
            {items.map((i) => (
              <article key={i.id} id={i.slug} className="scroll-mt-20">
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {i.category}
                </p>
                <h2 dir="ltr" className="mt-1 text-left text-xl font-semibold text-foreground">{i.title_en}</h2>
                {i.title_ur ? (
                  <p className="font-urdu text-sm text-muted-foreground" dir="rtl">
                    {i.title_ur}
                  </p>
                ) : null}
                <p dir="ltr" className="mt-3 whitespace-pre-line text-left text-sm text-foreground">{i.body_en}</p>
                {i.body_ur ? (
                  <p
                    className="font-urdu mt-3 whitespace-pre-line text-sm text-muted-foreground"
                    dir="rtl"
                  >
                    {i.body_ur}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </>
      )}

      <p className="mt-10 text-sm">
        <Link to="/zakat-calculator" className="text-primary underline underline-offset-4">
          {c.toCalculator}
        </Link>
      </p>
    </PublicShell>
  );
}
