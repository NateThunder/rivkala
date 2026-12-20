import test from "node:test";
import assert from "node:assert/strict";
import { publicAssetPath } from "../scripts/asset-path.js";

test("route groups stay out of public asset URLs", () => {
  for (const [folder, section] of [
    ["(pages)/(home)", "home"],
    ["(pages)/music", "music"],
    ["global", "global"],
  ]) {
    const path = publicAssetPath("app/" + folder + "/assets/images/art.webp");
    assert.equal(path, "/assets/" + section + "/images/art.webp");
  }
  assert.throws(() => publicAssetPath("private-media/file.pdf"));
});
