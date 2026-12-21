import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

function withSecurityHeaders(request: Request, response: Response): Response {
  try {
    const h = new Headers(response.headers);
    h.set("X-Content-Type-Options", "nosniff");
    h.set("Referrer-Policy", "strict-origin-when-cross-origin");
    h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    h.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    // Build assets under /assets/ have hashed file names, so they can be
    // cached for a year. Public files (logo, manifest, service worker) keep
    // their existing headers so updates are never stuck in cache.
    if (new URL(request.url).pathname.startsWith("/assets/")) {
      h.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: h,
    });
  } catch {
    return response;
  }
}

/**
 * Urdu pages live under /ur and their body already renders in Urdu on the
 * server, but the root shell hard-codes <html lang="en" dir="ltr"> and the
 * bootstrap script flips it before first paint. Rewrite that one tag here
 * so the very first HTML for /ur is already lang="ur" dir="rtl" (no flip,
 * correct language for crawlers). Only /ur HTML is buffered; everything
 * else streams through untouched. Any failure returns the original body.
 */
async function withUrduHtmlTag(request: Request, response: Response): Promise<Response> {
  try {
    const { pathname } = new URL(request.url);
    if (pathname !== "/ur" && !pathname.startsWith("/ur/")) return response;
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("text/html")) return response;
    if (response.headers.has("content-encoding")) return response;
    const html = await response.text();
    if (!html.includes('<html lang="en" dir="ltr">')) {
      return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
    }
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    return new Response(html.replace('<html lang="en" dir="ltr">', '<html lang="ur" dir="rtl">'), {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  } catch {
    return response;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await normalizeCatastrophicSsrResponse(
        await handler.fetch(request, env, ctx),
      );
      return withSecurityHeaders(request, await withUrduHtmlTag(request, response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
