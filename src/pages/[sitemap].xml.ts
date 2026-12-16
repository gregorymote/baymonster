import { clipping } from "../data/clipping";
import type { APIRoute } from "astro";
import { site } from "../data/site";
import { records } from "../lib/evidence";

export function getStaticPaths() {
  return site.origin ? [{ params: { sitemap: "sitemap" } }] : [];
}

export const GET: APIRoute = async () => {
  const paths = ["/", "/about/", clipping.href,
    ...(await records()).map(record => `/evidence/${record.slug}/`)];
  const urls = paths.map(path => `<url><loc>${site.origin}${path}</loc></url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`, { headers: { "Content-Type": "application/xml" } });
};
