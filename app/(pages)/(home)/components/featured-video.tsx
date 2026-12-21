import Image from "next/image";
import Link from "next/link";
import { getFeaturedVideo } from "@/backend/services/content";
import styles from "@/app/(pages)/(home)/styles/featured-video.module.css";
import poster from "@/app/global/assets/images/rivkala-creditmarianapires-3.webp";

export default async function FeaturedVideo() {
  const featuredVideo = await getFeaturedVideo();
  const featuredVideoEmbedUrl = `https://www.youtube.com/embed/${featuredVideo.youtube_id}?rel=0&modestbranding=1`;

  return (
    <div className={styles.featuredVideo}>
      <div className={styles.artboard}>
        <h2 id="featured-video-title" className={styles.title}>
          <span>Featured</span>{" "}
          <span>Video</span>
        </h2>
        <div className={styles.visualCluster}>
          <div className={styles.mediaBlock}>
            <div className={styles.tvFrame}>
              <span className={styles.screen}>
                <Image
                  className={styles.poster}
                  src={poster}
                  alt=""
                  fill
                  sizes="(width < 761px) calc(66.6vw - 1.332rem), min(27vw, 24rem)"
                />
                <iframe
                  className={styles.embed}
                  src={featuredVideoEmbedUrl}
                  title={featuredVideo.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
                <span className={styles.scanlines} aria-hidden="true" />
              </span>
              <Image
                className={styles.crt}
                src="/assets/global/images/crt-bigger.webp"
                width={1132}
                height={875}
                alt=""
                aria-hidden="true"
                sizes="(width < 761px) calc(100vw - 2rem), min(41vw, 36rem)"
              />
            </div>
            <div className={styles.actions} aria-label="Featured video actions">
              <Link className={`${styles.videoButton} ${styles.videoButtonPrimary}`} href="/videos">
                <span>Watch</span>
              </Link>
              <Link className={`${styles.videoButton} ${styles.videoButtonSecondary}`} href="/videos">
                <span>View all videos</span>
              </Link>
            </div>
          </div>
          <div className={styles.artwork} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
