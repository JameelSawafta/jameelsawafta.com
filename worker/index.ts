/**
 * Cloudflare Worker in front of the static site in ./dist.
 *
 * - Redirects www.jameelsawafta.com and plain http to https://jameelsawafta.com (301), keeping path and query.
 * - Serves everything else from the static assets, adding security and cache headers.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const APEX = 'jameelsawafta.com';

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

    // One hop to the canonical origin: https + apex.
    if (url.hostname === `www.${APEX}` || (url.protocol === 'http:' && url.hostname === APEX)) {
      url.hostname = APEX;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);

    // Astro fingerprints everything under /_astro/, so those files never change.
    if (url.pathname.startsWith('/_astro/') && response.ok) {
      response.headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return response;
  },
};
