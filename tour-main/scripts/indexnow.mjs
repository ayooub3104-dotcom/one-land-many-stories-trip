// Tells Bing (also used by ChatGPT search and Copilot) and other IndexNow engines which pages changed.
// Run after a deploy: npm run indexnow
import { readFile } from "node:fs/promises";

const KEY = "fc0c963a284a8372633bf23d246632a0"; // public by design: it matches public/fc0c963a284a8372633bf23d246632a0.txt
const host = "one-land-many-stories-trip.com";
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key: KEY, keyLocation: `https://${host}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${response.status} for ${urlList.length} URLs`);
if (!response.ok) process.exitCode = 1;
