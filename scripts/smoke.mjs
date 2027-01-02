import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const port = Number(process.env.PORT || 3000);
const base = "http://127.0.0.1:" + port;
const assets = Object.keys(JSON.parse(readFileSync("scripts/assets.json", "utf8")));

async function expectStatus(path, status = 200, options = { method: "HEAD" }) {
  const response = await fetch(base + path, { redirect: "manual", ...options });
  assert.equal(response.status, status, path + " returned " + response.status);
  return response;
}

for (const path of ["/", "/bio", "/music", "/live", "/videos", "/epk", "/contact", "/shop", "/shop/cart", "/admin"]) {
  await expectStatus(path);
}

const about = await (await expectStatus("/bio", 200, { method: "GET" })).text();
assert.match(about, /aria-label="Download EPK"/);
assert.match(about, /href="\/epk#press-photo-grid"/);
for (const domain of ["notion.online", "open.spotify.com", "ukjazznews.com", "www.jazznorth.org"]) {
  assert.ok(about.includes('href="https://' + domain + '/'), "Missing About link to " + domain);
}

assert.equal((await expectStatus("/gallery", 307)).headers.get("location"), "/videos");
const gallery = await (await expectStatus("/videos", 200, { method: "GET" })).text();
assert.equal(gallery.match(/aria-haspopup="dialog"/g)?.length, 12, "Expected twelve gallery photos");
assert.equal(gallery.match(/aria-label="Play /g)?.length, 8, "Expected eight gallery play buttons");
const frames = [...gallery.matchAll(/<button [^>]*aria-label="(?:View|Play) [^>]*><img [^>]*?src="([^"]+)"/g)];
assert.equal(frames.length, 20, "Expected an image in every gallery frame");
for (const [, src] of frames) {
  const url = new URL(src, base);
  const image = url.searchParams.get("url") ?? url.pathname;
  assert.match(image, /^\/assets\/.+\.webp$/, "Gallery images must use published files");
  assert.equal((await expectStatus(image)).headers.get("content-type"), "image/webp");
}

const paths = [...new Set(assets.flatMap(name => [
  "/" + name,
  "/" + name.split("/").map(encodeURIComponent).join("/").replaceAll("(", "%28").replaceAll(")", "%29"),
]))];
async function checkAssets() {
  while (paths.length) {
    const path = paths.pop();
    const response = await expectStatus(path);
    const mime = response.headers.get("content-type");
    assert.match(mime, /^(image|video)\//, path);
    if (path === "/favicon.png") assert.equal(mime, "image/png");
    if (/^\/IMAGES(?: |%20)OF(?: |%20)ME\/Rivkala-creditMarianaPires-[2-5]\.jpg$/.test(path)) {
      assert.equal(mime, "image/jpeg");
    }
  }
}
await Promise.all(Array.from({ length: 4 }, checkAssets));
await expectStatus("/api/media/epk-pdf/RIVKALA_EPK_OFFICIAL.pdf");
await expectStatus("/api/media/music-downloads/test.mp3", 404);
await expectStatus("/api/admin/gigs", 401, { method: "GET" });
await expectStatus("/api/shop/checkout", 400, { method: "POST", body: JSON.stringify({ lines: [null] }) });
await expectStatus("/api/contact", 415, { method: "POST", body: "{}" });
console.log("Verified 10 pages,", assets.length, "media aliases, press downloads and API responses.");
