import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const siteUrl = "https://one-land-many-stories-trip.com";
const lastModified = "2026-11-11";
const vite = await createServer({
  root,
  configFile: path.join(root, "vite.config.ts"),
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { tours } = await vite.ssrLoadModule("/src/data/tours.ts");
  const routes = ["/", ...tours.map((tour) => `/tours/${tour.id}`)];
  const xmlEscape = (value) => value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
  const entries = routes.map((route) => `  <url>\n    <loc>${xmlEscape(`${siteUrl}${route}`)}</loc>\n    <lastmod>${lastModified}</lastmod>\n  </url>`);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  await writeFile(path.join(root, "public", "sitemap.xml"), sitemap, "utf8");
  console.log(`Generated sitemap.xml with ${routes.length} URLs.`);
} finally {
  await vite.close();
}