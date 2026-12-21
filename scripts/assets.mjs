import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import assert from "node:assert/strict";

import { publicAssetPath } from "./asset-path.js";

const manifest = JSON.parse(readFileSync("scripts/assets.json", "utf8"));
const outputs = new Map();
const checkOnly = process.argv.includes("--check");
const aliases = new Set();
for (const [legacy, original] of Object.entries(manifest)) {
  assert(existsSync(original), original);
  const source = original.replace(/\.(png|jpe?g)$/, ".webp");
  outputs.set(publicAssetPath(source), source);
  if (legacy === "favicon.png" || /^IMAGES OF ME\/Rivkala-creditMarianaPires-[2-5]\.jpg$/.test(legacy)) {
    aliases.add("/" + legacy);
    outputs.set(publicAssetPath(original), original);
  }
}

for (const root of ["admin", "backend", "app"]) {
  for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
    const path = join(file.parentPath, file.name);
    const routeFolder = root === "app" && file.isDirectory() &&
      /^(?:\([a-z-]+\)|\[(?:\.\.\.)?[a-z-]+\])$/.test(file.name);
    if (!routeFolder) assert(/^[a-z0-9]+(?:[-.][a-z0-9]+)*$/.test(file.name), path);
    if (!file.isFile() || !/\.(tsx?|css)$/.test(path)) continue;
    const source = readFileSync(path, "utf8");
    for (const [, ref] of source.matchAll(/["']((?:@\/app\/|\/)[^"'?\n]+?\.(?:png|jpe?g|webp|svg|mp4|mov))(?=["'?])/gi)) {
      const valid = ref.startsWith("@/") ? existsSync(ref.slice(2)) : outputs.has(decodeURIComponent(ref)) || aliases.has(decodeURIComponent(ref));
      assert(valid, path + " references " + ref);
    }
  }
}
for (const [url, file] of outputs) {
  assert(existsSync(file), "Missing asset: " + file);
  if (checkOnly) continue;
  const dest = "public" + url;
  mkdirSync(dirname(dest), { recursive: true });
  copyFileSync(file, dest);
}
console.log(checkOnly ? "Checked" : "Prepared", outputs.size, "public assets");
