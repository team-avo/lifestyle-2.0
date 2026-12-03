// Which WordPress pages are served straight from WP (headless) at their live URL.
// Everything else on the site is a hand-built page under app/.
//
// The /los-angeles/* pages are hand-built on purpose: the live site rewrites
// their text with a server-side snippet that the REST API never runs, so the
// API returns older copy than visitors see.

/** Top-level WP pages rendered by app/[slug]/page.tsx, besides the blog posts. */
export function isWpTopLevelPage(path: string): boolean {
  return (
    /^\/interventionist-[a-z0-9-]+\/$/.test(path) || // 42 state + city location pages
    [
      "/intervention-services-malibu/",
      "/grant-overmire/",
      "/treatment-guide-thank-you/",
    ].includes(path)
  );
}

/**
 * Hand-built pages whose BODY text is pulled verbatim from WP (no WP routing).
 * Legal text must match the live site word for word.
 */
export const WP_CONTENT_ONLY_PATHS = ["/privacy-policy/", "/terms-and-conditions/"];
