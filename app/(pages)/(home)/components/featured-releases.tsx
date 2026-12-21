import Image from "next/image";
import Link from "next/link";
import { getMusicLinks } from "@/backend/services/content";
import matchbook from "../assets/images/decor/crushed-velvet-matchbook.webp";
import note from "../assets/images/decor/cabaret-napkin.webp";
import styles from "../styles/featured-releases.module.css";
import FeaturedReleasePlayer from "./featured-release-player";
import { MotionFrame } from "./featured-releases-collage";

const publicAudioBase = "https://rivkala.com/api/media/music-audio/";

// The public uploads keep the homepage playable when the catalog has no track records.
const featuredCatalog = [
  {
    id: "crushed-velvet",
    publicTracks: [
      ["Rivkala's Introlude", "1784286608066-Rivkala_s_Introlude.mp3"],
      ["Chess", "1784286628035-Rivkala_-_Chess__Official_Video_.mp3"],
      ["Vultures", "1784286639801-Rivkala_-_Vultures__Official_Video_.mp3"],
      ["Bitter and Twisted (Bartender's Lament)", "1784286648328-Bitter_and_Twisted__Bartender_s_Lament_.mp3"],
      ["All I Should Expect", "1784286666034-Rivkala_-_All_I_Should_Expect__Official_Video_.mp3"],
      ["Last Orders (skit)", "1784286717877-Last_Orders__Skit_.mp3"],
      ["Lonely Shade of Blue", "1784286734880-Lonely_Shade_of_Blue.mp3"],
    ],
  },
  {
    id: "zip-lock-teeth",
    publicTracks: [["Zip Lock Teeth", "1784286815679-Zip_Lock_Teeth.mp3"]],
  },
] as const;

export default async function FeaturedReleases() {
  const musicLinks = await getMusicLinks();
  const releases = featuredCatalog.flatMap(({ id, publicTracks }) => {
    const release = musicLinks.find((item) => item.id === id);
    if (!release) return [];

    return [{
      id,
      title: release.title,
      cover: release.thumbnail_src || `/assets/global/images/${id}.webp`,
      alt: release.thumbnail_alt || `${release.title} cover artwork`,
      tracks: release.tracks.length
        ? release.tracks.filter((track) => track.audio_src).map((track) => ({
            title: track.title,
            src: track.audio_src,
          }))
        : publicTracks.map(([title, file]) => ({ title, src: publicAudioBase + file })),
    }];
  });

  if (!releases.length) return null;

  return (
    <div className={styles.featuredReleases}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 id="featured-releases-title" className={styles.title}>
            <span>Featured</span>{" "}
            <span>Releases</span>
          </h2>
          <Link className={styles.allReleasesLink} href="/music">
            View all releases <span aria-hidden="true">→</span>
          </Link>
        </header>

        <MotionFrame className={styles.collageDetails}>
          <div className={styles.note}>
            <Image src={note} alt="" sizes="(max-width: 760px) 85vw, (max-width: 1350px) 59vw, 800px" />
            <p>Welcome to the bitter and twisted world of the Crushed Velvet cabaret bar…</p>
          </div>
          <Link
            className={styles.matchbook}
            href="/shop/products/crushed-velvet-matchbooks"
            aria-label="Shop Crushed Velvet Matchbooks"
          >
            <Image src={matchbook} alt="" sizes="(max-width: 760px) 100px, (max-width: 1350px) 17vw, 224px" />
          </Link>
        </MotionFrame>

        <FeaturedReleasePlayer releases={releases} />
      </div>
    </div>
  );
}
