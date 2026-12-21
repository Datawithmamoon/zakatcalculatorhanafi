import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
// Loaded lazily so the Supabase client it imports stays out of the initial
// bundle on every public page (slow networks / low-end phones).
const NotificationPrompt = lazy(() =>
  import("@/components/notifications/NotificationPrompt").then((m) => ({
    default: m.NotificationPrompt,
  })),
);
// Only ever visible inside the installed app; lazy so it costs nothing
// for ordinary browser visitors.
const ReinstallBanner = lazy(() =>
  import("@/components/ReinstallBanner").then((m) => ({
    default: m.ReinstallBanner,
  })),
);
function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#0f5132" },
      { name: "author", content: "Zakat Calculator Hanafi" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "google-site-verification", content: "uQNYxnpnkIgOO8jIgO5UY6v61PmsD4RD29NLFjLkN5g" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Zakat Calculator Hanafi" },
      { property: "og:locale", content: "en" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "apple-mobile-web-app-title", content: "Zakat Calculator Hanafi" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { title: "Zakat Calculator Hanafi" },
      { property: "og:title", content: "Zakat Calculator Hanafi" },
      { name: "twitter:title", content: "Zakat Calculator Hanafi" },
      { name: "description", content: "An Islamic Zakat calculator for Muslims to accurately determine Zakat obligations based on Hanafi Fiqh." },
      { property: "og:description", content: "An Islamic Zakat calculator for Muslims to accurately determine Zakat obligations based on Hanafi Fiqh." },
      { name: "twitter:description", content: "An Islamic Zakat calculator for Muslims to accurately determine Zakat obligations based on Hanafi Fiqh." },
      { property: "og:url", content: "https://zakatcalculatorhanafi.lovable.app/" },
      { property: "og:image", content: "https://zakatcalculatorhanafi.lovable.app/logo.webp" },
      { property: "og:image:width", content: "2000" },
      { property: "og:image:height", content: "2000" },
      { property: "og:image:alt", content: "Zakat Calculator Hanafi logo" },
      { name: "twitter:image", content: "https://zakatcalculatorhanafi.lovable.app/logo.webp" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
            { rel: "icon", type: "image/webp", href: "/logo.webp?v=3.0" },
      { rel: "apple-touch-icon", href: "/logo.webp?v=3.0" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&display=swap",
      },
      { rel: "manifest", href: "/manifest.webmanifest?v=3.0" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://zakatcalculatorhanafi.lovable.app/#organization",
              name: "Zakat Calculator Hanafi",
              url: "https://zakatcalculatorhanafi.lovable.app/",
              logo: "https://zakatcalculatorhanafi.lovable.app/logo.webp",
            },
            {
              "@type": "WebSite",
              "@id": "https://zakatcalculatorhanafi.lovable.app/#website",
              name: "Zakat Calculator Hanafi",
              url: "https://zakatcalculatorhanafi.lovable.app/",
              inLanguage: ["en", "ur"],
              publisher: { "@id": "https://zakatcalculatorhanafi.lovable.app/#organization" },
            },
          ],
        }),
      },
    ],
  }),


  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Applies saved language/direction/theme before first paint to avoid an LTR
// flash for Urdu readers (and a light flash in dark mode).
const PREFS_BOOTSTRAP = `(function(){try{var e=document.documentElement;var path=window.location.pathname;if(path==="/ur"||path.indexOf("/ur/")===0){e.lang="ur";e.dir="rtl";}var s=localStorage.getItem("hanafi-zakat-state-v1");if(!s)return;var p=(JSON.parse(s)||{}).prefs||{};if(p.lang&&e.lang!=="ur"){e.lang=p.lang;e.dir=p.lang==="ur"?"rtl":"ltr";}if(p.dark)e.classList.add("dark");if(p.highContrast)e.classList.add("hc");}catch(_){}})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOTSTRAP }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Register the service worker on every visit (not only after notification
  // permission) so Chrome can offer app installation, and capture the
  // install prompt early in case it fires before the install button mounts.
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      (window as unknown as { __bipEvent?: Event }).__bipEvent = e;
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Suspense fallback={null}><NotificationPrompt /></Suspense>
      <Suspense fallback={null}><ReinstallBanner /></Suspense>
    </QueryClientProvider>
  );
}
