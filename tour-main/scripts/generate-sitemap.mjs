import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const lastModified = new Date().toISOString().slice(0, 10);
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
  const { LANGUAGES, absoluteUrl } = await vite.ssrLoadModule("/src/lang.ts");
  const { blogPosts } = await vite.ssrLoadModule("/src/data/blog.ts");
  const routes = [
    "/",
    ...tours.map((tour) => `/tours/${tour.id}`),
    "/blog",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];
  const xmlEscape = (value) => value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
  // One entry per language, each listing all its translations (hreflang).
  const entries = routes.flatMap((route) => {
    const alternates = [
      ...LANGUAGES.map((code) => [code, absoluteUrl(route, code)]),
      ["x-default", absoluteUrl(route, "en")],
    ].map(([code, href]) => `    <xhtml:link rel="alternate" hreflang="${code}" href="${xmlEscape(href)}"/>`);
    return LANGUAGES.map((code) => [
      "  <url>",
      `    <loc>${xmlEscape(absoluteUrl(route, code))}</loc>`,
      `    <lastmod>${lastModified}</lastmod>`,
      ...alternates,
      "  </url>",
    ].join("\n"));
  });
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");

  await writeFile(path.join(root, "public", "sitemap.xml"), sitemap, "utf8");
  console.log(`Generated sitemap.xml with ${entries.length} URLs.`);
} finally {
  await vite.close();
}
