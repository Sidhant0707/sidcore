import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const dir = process.argv[2] || "out";
const read = (name) => readFileSync(join(dir, name));
const html = read("index.html").toString();
const files = new Set();
let size = 0;
for (let i = 0; i <= 120; i++) {
  const data = read("frames/" + i + ".webp");
  assert.equal(data.subarray(8, 12).toString(), "WEBP");
  assert.equal(data.readUInt32LE(4) + 8, data.length);
  files.add(data.toString("base64"));
  size += data.length;
}
assert.equal(files.size, 121);
const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
assert.equal(ids.length, new Set(ids).size);
assert.equal(html.match(/<section /g).length, 5);
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.includes(":")) continue;
  if (url.startsWith("#")) assert(ids.includes(url.slice(1)), url);
  else assert(existsSync(join(dir, url.split("?")[0])), url);
}
for (const k of [0, 48, 72, 96, 120])
  assert(html.includes('src="/frames/' + k + '.webp"'));
for (const link of [
  "mailto:sidhantkumar0707@gmail.com",
  "https://mockmorph.vercel.app/",
  "https://codeautopsy-lyart.vercel.app/",
  "https://github.com/Sidhant0707/FleetSync",
  "/Sidhant_Resume.pdf",
])
  assert(html.includes('href="' + link + '"'), link);
const pdf = read("Sidhant_Resume.pdf");
assert.equal(pdf.subarray(0, 4).toString(), "%PDF");
assert(pdf.equals(read("SidhantKumar_Resume.pdf")));
assert.equal(read("CNAME").toString().trim(), "sidcore.in");
assert(html.includes('rel="canonical" href="https://sidcore.in/"'));
assert(
  html.includes(
    'property="og:image" content="https://sidcore.in/sidcore-share.jpg"',
  ),
);
assert(html.includes('name="twitter:card" content="summary_large_image"'));
assert(read("sitemap.xml").includes("<loc>https://sidcore.in/</loc>"));
assert(read("robots.txt").includes("https://sidcore.in/sitemap.xml"));
for (const path of [
  "sidcore-share.jpg",
  "apple-touch-icon.png",
  "400Regular.woff",
  "700Bold.woff",
  "worktable.js",
])
  assert(read(path).length, path);
console.log(
  files.size,
  "distinct frames,",
  size,
  "bytes. Five scenes, links, two resume paths and metadata verified.",
);
