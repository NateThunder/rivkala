import type { ShopCheckoutLine } from "@/backend/types/shop";

export function validCheckoutLine(line: ShopCheckoutLine) {
  if (!line || typeof line !== "object") return false;
  const validQuantity = Number.isInteger(line.quantity) && line.quantity >= 1 && line.quantity <= 20;
  const shopLine = typeof line.variantId === "string" && Boolean(line.variantId.trim()) && !line.musicKind && !line.musicId;
  const musicLine = !line.variantId && (line.musicKind === "release" || line.musicKind === "track") && typeof line.musicId === "string" && Boolean(line.musicId.trim());
  return validQuantity && (shopLine || musicLine);
}

export function encodeCheckoutLine(line: ShopCheckoutLine) {
  const reference = line.variantId
    ? `shop:${line.variantId}`
    : `music:${line.musicKind}:${line.musicId}`;
  return `${reference}|${line.quantity}`;
}

export function decodeCheckoutLine(value: string): ShopCheckoutLine | null {
  const [reference, quantityText] = value.split("|");
  const quantity = Number(quantityText);
  if (reference.startsWith("shop:")) return { variantId: reference.slice(5), quantity };
  if (reference.startsWith("music:release:")) return { musicKind: "release", musicId: reference.slice(14), quantity };
  if (reference.startsWith("music:track:")) return { musicKind: "track", musicId: reference.slice(12), quantity };
  // Backwards compatibility for sessions created before typed checkout references.
  if (reference) return { variantId: reference, quantity };
  return null;
}
