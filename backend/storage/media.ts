import { parseByteRange } from "./byte-range";
import "server-only";
import path from "path";
import { getR2, saveMediaAsset, UPLOAD_DIR } from "@/backend/database/store";

function sanitizeFileName(name: string) {
  const base = name.replace(/\\/g, "/").split("/").pop() || "upload";
  return base.replace(/[^a-zA-Z0-9._-]/g, "_");
}

function contentTypeForPath(filePath: string) {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".avif") return "image/avif";
  if (ext === ".pdf") return "application/pdf";
  if (ext === ".mp3") return "audio/mpeg";
  if (ext === ".wav") return "audio/wav";
  if (ext === ".zip") return "application/zip";
  return "application/octet-stream";
}

export function mediaPublicPath(key: string) {
  return `/api/media/${key.split("/").map(encodeURIComponent).join("/")}`;
}

export async function uploadMediaFile(bucket: "music" | "music-audio" | "music-downloads" | "epk-photos" | "epk-pdf", file: File) {
  const safeName = sanitizeFileName(file.name);
  const key = `${bucket}/${Date.now()}-${safeName}`;
  const body = await file.arrayBuffer();
  const contentType = file.type || contentTypeForPath(safeName);
  const r2 = await getR2();

  if (r2) {
    await r2.put(key, body, {
      httpMetadata: { contentType },
      customMetadata: { originalName: safeName },
    });
  } else {
    const { mkdir, writeFile } = await import("fs/promises");
    const filePath = path.join(UPLOAD_DIR, ...key.split("/"));
    await mkdir(path.dirname(filePath), { recursive: true });
    await writeFile(filePath, Buffer.from(body));
  }

  const asset = await saveMediaAsset({
    key,
    original_name: safeName,
    content_type: contentType,
    size: file.size,
    bucket,
    public_path: bucket === "music-downloads" ? "" : mediaPublicPath(key),
    created_at: new Date().toISOString(),
  });

  return asset;
}

export async function deleteMediaFile(key: string) {
  if (!key) return;
  const r2 = await getR2();
  if (r2?.delete) {
    await r2.delete(key);
    return;
  }
  try {
    const { unlink } = await import("fs/promises");
    await unlink(path.join(UPLOAD_DIR, ...key.split("/")));
  } catch {
    // A missing file is already deleted.
  }
}

export async function getMediaFile(key: string, rangeHeader: string | null = null) {
  const safeKey = key
    .split("/")
    .filter(Boolean)
    .map((segment) => segment.replace(/[^a-zA-Z0-9._-]/g, "_"))
    .join("/");
  const r2 = await getR2();
  if (r2) {
    const metadata = r2.head ? await r2.head(safeKey) : null;
    const size = metadata?.size ?? 0;
    const range = size ? parseByteRange(rangeHeader, size) : null;
    const object = await r2.get(
      safeKey,
      range ? { range: { offset: range.start, length: range.length } } : undefined
    );
    if (object) {
      const contentType = object.httpMetadata?.contentType ?? contentTypeForPath(safeKey);
      const resolvedSize = size || object.size || 0;
      const resolvedRange = range ?? (resolvedSize ? { start: 0, end: resolvedSize - 1, length: resolvedSize } : null);
      const details = { contentType, size: resolvedSize, range: resolvedRange, partial: Boolean(range) };
      if (object.body) return { body: object.body, ...details };
      if (object.arrayBuffer) return { body: await object.arrayBuffer(), ...details };
      return null;
    }
    if (process.env.NODE_ENV === "production") return null;
  }
  try {
    const { readFile } = await import("fs/promises");
    let buffer: Buffer;
    try {
      buffer = await readFile(path.join(UPLOAD_DIR, ...safeKey.split("/")));
    } catch (error) {
      if (safeKey !== "epk-pdf/RIVKALA_EPK_OFFICIAL.pdf") throw error;
      buffer = await readFile(path.join(process.cwd(), "private-media", "RIVKALA_EPK_OFFICIAL.pdf"));
    }
    const requestedRange = parseByteRange(rangeHeader, buffer.byteLength);
    const selected = requestedRange ? buffer.subarray(requestedRange.start, requestedRange.end + 1) : buffer;
    const body = selected.buffer.slice(
      selected.byteOffset,
      selected.byteOffset + selected.byteLength
    ) as ArrayBuffer;
    return {
      body,
      contentType: contentTypeForPath(safeKey),
      size: buffer.byteLength,
      range: requestedRange ?? { start: 0, end: buffer.byteLength - 1, length: buffer.byteLength },
      partial: Boolean(requestedRange),
    };
  } catch {
    return null;
  }
}
