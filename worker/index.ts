/**
 * Cloudflare Worker in front of the static site in ./dist.
 *
 * - Answers terminal clients (curl, wget, HTTPie) asking for "/" with the plain-text page (dist/cli.txt),
 *   on http and www too, so `curl jameelsawafta.com` works without -L.
 * - Redirects www.jameelsawafta.com and plain http to https://jameelsawafta.com (301), keeping path and query.
 * - Serves everything else from the static assets, adding security and cache headers.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const APEX = 'jameelsawafta.com';

/** User agents that get the terminal version of the home page. */
const TERMINAL_CLIENT = /^(curl|wget|httpie|xh)\//i;

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
};

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/' && TERMINAL_CLIENT.test(request.headers.get('User-Agent') ?? '')) {
      const text = await env.ASSETS.fetch(new Request(new URL('/cli.txt', url), { method: request.method }));
      return new Response(text.body, {
        status: text.ok ? 200 : 502,
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache', Vary: 'User-Agent' },
      });
    }

    // One hop to the canonical origin: https + apex.
    if (url.hostname === `www.${APEX}` || (url.protocol === 'http:' && url.hostname === APEX)) {
      url.hostname = APEX;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // The CV used to be a PDF, and had an Arabic copy; now there is one English page.
    if (['/Jameel_Sawafta_CV.pdf', '/ar/cv', '/ar/cv/'].includes(url.pathname)) {
      return Response.redirect(`https://${APEX}/cv/`, 301);
    }

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
    // "/" depends on the client: HTML for browsers, text for terminals.
    if (url.pathname === '/') response.headers.append('Vary', 'User-Agent');

    // Astro fingerprints everything under /_astro/, so those files never change.
    if (url.pathname.startsWith('/_astro/') && response.ok) {
      response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return response;
  },
};
