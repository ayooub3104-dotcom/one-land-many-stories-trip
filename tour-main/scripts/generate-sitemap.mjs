import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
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
  const { LANGUAGES, SITE_URL, absoluteUrl } = await vite.ssrLoadModule("/src/lang.ts");
  const { blogPosts } = await vite.ssrLoadModule("/src/data/blog.ts");
  const routes = [
    "/",
    ...tours.map((tour) => `/tours/${tour.id}`),
    "/blog",
    ...blogPosts.map((post) => `/blog/${post.slug}`),
  ];
  // Only the guides have a real date. Google ignores <lastmod> on a site where it always says "today".
  const dates = new Map(blogPosts.map((post) => [`/blog/${post.slug}`, post.date]));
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
      ...(dates.has(route) ? [`    <lastmod>${dates.get(route)}</lastmod>`] : []),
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

  // llms.txt: the same facts as the pages, in plain text for AI assistants.
  const priceText = (tour) => {
    if (tour.perPersonFrom) return `From ${tour.groupPrice} per person, depending on group size.`;
    if (tour.groupPriceLabel) return `${tour.groupPriceLabel} ${tour.groupPrice}, ${tour.privatePriceLabel.toLowerCase()} ${tour.privatePrice}.`;
    if (!tour.options?.length) return `Group ${tour.groupPrice} per person, private ${tour.privatePrice} for 2 people.`;
    const range = (key) => {
      const values = tour.options.map((option) => Number.parseFloat(option[key]));
      return `${Math.min(...values)} € to ${Math.max(...values)} €`;
    };
    return `${tour.options.length} packages: group ${range("groupPrice")} per person, private ${range("privatePrice")} for 2 people.`;
  };
  const tourLine = (tour) =>
    `- [${tour.name}](${SITE_URL}/tours/${tour.id}): ${tour.duration}. ${tour.shortDescription} ${priceText(tour)}`;
  const isMultiDay = (tour) => tour.category === "Multi-Day Desert Trips";
  const llms = [
    "# One Land, Many Stories trip",
    "",
    "> Local tour operator based in Marrakech, Morocco. We organise private and small-group day trips from Marrakech, multi-day Sahara desert trips and complete Morocco tours, with local guides, transport and accommodation arranged for travellers.",
    "",
    "Contact: WhatsApp / phone +212 667-855132 · onelandmanystoriestrip@gmail.com · Derb Tizougarine, rue Dar El Bacha, Marrakech 40030, Morocco.",
    `Guides speak English, French, Spanish and Arabic. Website languages: English (${SITE_URL}/), French (/fr), Spanish (/es), Italian (/it) and Arabic (/ar).`,
    "",
    "## Multi-day tours",
    "",
    ...tours.filter(isMultiDay).map(tourLine),
    "",
    "## Day trips and experiences from Marrakech",
    "",
    ...tours.filter((tour) => !isMultiDay(tour)).map(tourLine),
    "",
    "## Travel guides",
    "",
    ...blogPosts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug})`),
    "",
    "## Booking",
    "",
    "- Every tour page has a WhatsApp booking button. The team confirms availability and the final price before you pay.",
    `- [Contact and booking](${SITE_URL}/#contact)`,
    "",
    "## Optional",
    "",
    `- [Home page](${SITE_URL}/)`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    "",
  ].join("\n");
  await writeFile(path.join(root, "public", "llms.txt"), llms, "utf8");
  console.log("Generated llms.txt.");
} finally {
  await vite.close();
}
