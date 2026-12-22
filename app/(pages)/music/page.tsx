import { getMusicLinks } from "@/backend/services/content";
import type { MusicTrack } from "@/backend/types/admin";
import SectionPage from "@/app/global/components/section-page";
import MusicPageClient from "@/app/(pages)/music/components/music-page-client";

const catalogAssets = new Map([
  ["crushed-velvet", {
    cover: "Crushed%20Velvet",
    tracks: [
      "Rivkala's Introlude",
      "Chess",
      "Vultures",
      "Bitter and Twisted (Bartender's Lament)",
      "All I Should Expect",
      "Last Orders (skit)",
      "Lonely Shade of Blue",
    ],
  }],
  ["chess", { cover: "Chess", tracks: ["Chess"] }],
  ["zip-lock-teeth", { cover: "Zip%20Lock%20Teeth", tracks: ["Zip Lock Teeth"] }],
]);

export const dynamic = "force-dynamic";

export default async function MusicPage() {
  const musicLinks = (await getMusicLinks()).map((release) => {
    const assets = catalogAssets.get(release.id);
    if (!assets) return release;

    const coverPath = `/Album%20covers/${assets.cover}`;
    const tracks = release.tracks?.length ? release.tracks : assets.tracks.map((title, index): MusicTrack => ({
      id: `${release.id}-listing-${index + 1}`,
      release_id: release.id,
      title,
      audio_src: "",
      spotify_url: "",
      apple_music_url: "",
      bandcamp_url: "",
      youtube_url: "",
      shop_variant_id: "",
      sale_enabled: false,
      price_gbp: 0,
      download_mp3_key: "",
      download_wav_key: "",
      order_index: index,
    }));

    return {
      ...release,
      thumbnail_src: !release.thumbnail_src || release.thumbnail_src === `${coverPath}.png`
        ? `/assets/global/images/${release.id}.webp`
        : release.thumbnail_src,
      tracks,
    };
  });

  return (
    <SectionPage title="Music" variant="music">
      <MusicPageClient musicLinks={musicLinks} />
    </SectionPage>
  );
}
