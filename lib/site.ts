// Single source of truth for the site's public origin.
//
// When the custom domain goes live, set NEXT_PUBLIC_SITE_URL in the Vercel
// project (e.g. https://usmanrehan.com) and every surface follows it:
// metadataBase, canonical, OpenGraph, the sitemap, robots.txt, and the
// Person JSON-LD. Nothing else hardcodes the host.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://usmanrehan-site.vercel.app"
).replace(/\/+$/, "");
