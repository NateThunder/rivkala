import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseByteRange } from "../backend/storage/byte-range.ts";
import { validCheckoutLine, encodeCheckoutLine, decodeCheckoutLine } from "../backend/payments/checkout-line.ts";
import { isValidUrl, extractYouTubeId, requireOrder } from "../backend/validation/validation.ts";

test("checkout preserves products, digital purchases and older sessions", () => {
  for (const line of [
    { variantId: "vinyl", quantity: 2 },
    { musicKind: "release", musicId: "crushed-velvet", quantity: 1 },
    { musicKind: "track", musicId: "chess", quantity: 1 },
  ]) {
    assert.ok(validCheckoutLine(line));
    assert.deepEqual(decodeCheckoutLine(encodeCheckoutLine(line)), line);
  }
  assert.deepEqual(decodeCheckoutLine("vinyl|2"), { variantId: "vinyl", quantity: 2 });
});

test("rejects ambiguous or invalid cart lines", () => {
  for (const line of [null, {}, { variantId: 1, quantity: 1 },
    { variantId: "x", musicKind: "track", musicId: "y", quantity: 1 },
    ...[0, 1.5, 21].map(quantity => ({ variantId: "x", quantity }))]) {
    assert.equal(validCheckoutLine(line), false);
  }
});

test("audio ranges support seeking, suffixes and clipping", () => {
  for (const range of ["bytes=7-", "bytes=-3", "bytes=7-25"]) {
    assert.deepEqual(parseByteRange(range, 10), { start: 7, end: 9, length: 3 });
  }
  for (const range of ["bytes=10-", "bytes=1-0", "bytes=1-2,4-5", "bytes=1-2-3"]) {
    assert.equal(parseByteRange(range, 10), null);
  }
});

test("admin links, video IDs and ordering", () => {
  assert.equal(extractYouTubeId("https://youtu.be/LK7PeIOZiVY"), "LK7PeIOZiVY");
  assert.equal(isValidUrl("javascript:void(0)"), false);
  assert.equal(requireOrder(undefined, 4), 4);
  assert.throws(() => requireOrder(-1, 4));
});

test("reorder endpoints retain their HTTP methods", () => {
  for (const name of ["gigs", "music-links", "music-tracks", "videos"]) {
    const method = name === "music-tracks" ? "PATCH" : "POST";
    const route = readFileSync("app/api/admin/" + name + "/reorder/route.ts", "utf8");
    assert.ok(route.includes("export const " + method + " = reorderHandler("));
  }
});
