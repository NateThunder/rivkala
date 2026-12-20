import type { NextRequest } from "next/server";
import { adminRoute, data, parseBody } from "@/backend/services/admin-route";
import { deleteRow, fetchRows, updateRow } from "@/backend/database/store";
import type { MusicLink, MusicTrack } from "@/backend/types/admin";
import { optionalString, optionalUrl, requireString } from "@/backend/validation/validation";
import { deleteReplacedSaleFiles, deleteSaleFiles, musicSalePayload } from "@/backend/services/music-sales";

function trackPatch(body: Record<string, unknown>, allowSale: boolean) {
  return {
    release_id: requireString(body.release_id, "release_id", { max: 200 }),
    title: requireString(body.title, "title", { max: 160 }),
    audio_src: optionalString(body.audio_src, 2000),
    spotify_url: optionalUrl(body.spotify_url, "spotify_url"),
    apple_music_url: optionalUrl(body.apple_music_url, "apple_music_url"),
    bandcamp_url: optionalUrl(body.bandcamp_url, "bandcamp_url"),
    youtube_url: optionalUrl(body.youtube_url, "youtube_url"),
    shop_variant_id: optionalString(body.shop_variant_id, 200),
    ...musicSalePayload({ ...body, sale_enabled: allowSale && body.sale_enabled === true }, false),
  };
}

type RouteCtx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, ctx: RouteCtx) {
  return adminRoute(async () => {
    const { id } = await ctx.params;
    const body = await parseBody<Record<string, unknown>>(req);
    const releaseId = requireString(body.release_id, "release_id", { max: 200 });
    const release = (await fetchRows<MusicLink>("music_links", { filters: { id: releaseId }, limit: 1 }))[0];
    if (!release) throw new Error("Release not found");
    const previous = (await fetchRows<MusicTrack>("music_tracks", { filters: { id }, limit: 1 }))[0];
    const patch = trackPatch(body, release.release_type !== "SINGLE");
    const current = await updateRow<MusicTrack>("music_tracks", id, patch);
    await deleteReplacedSaleFiles(previous, patch);
    return data(current);
  });
}

export async function DELETE(_req: NextRequest, ctx: RouteCtx) {
  return adminRoute(async () => {
    const { id } = await ctx.params;
    const track = (await fetchRows<MusicTrack>("music_tracks", { filters: { id }, limit: 1 }))[0];
    if (track) await deleteSaleFiles(track);
    await deleteRow("music_tracks", id);
    return data({ ok: true });
  });
}
