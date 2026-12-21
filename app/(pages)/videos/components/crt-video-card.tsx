import Image from "next/image";
import type { VideoItem } from "@/backend/types/admin";
import TornPaperLabel from "@/app/(pages)/videos/components/torn-paper-label";
import styles from "@/app/(pages)/videos/styles/video-room.module.css";

type CRTVideoCardProps = {
  index: number;
  isPlaying: boolean;
  onPlay: (video: VideoItem) => void;
  video: VideoItem;
};

export default function CRTVideoCard({
  index,
  isPlaying,
  onPlay,
  video,
}: CRTVideoCardProps) {
  const titleId = `video-title-${video.id}`;
  return (
    <article
      className={styles.videoCard}
      style={{ "--card-index": index } as React.CSSProperties}
      aria-labelledby={titleId}
    >
      {index === 1 ? (
        <Image
          className={styles.cardFlower}
          src="/assets/videos/images/flower-2.webp"
          width={165}
          height={269}
          alt=""
          aria-hidden="true"
          sizes="7rem"
        />
      ) : null}

      {index === 2 ? (
        <Image
          className={styles.cardLeaf}
          src="/assets/videos/images/leaf.webp"
          width={165}
          height={269}
          alt=""
          aria-hidden="true"
          sizes="6rem"
        />
      ) : null}

      <h2 id={titleId} className={styles.srOnly}>
        {video.title}
      </h2>

      <div className={styles.videoPrimaryAction}>
        <span className={styles.tvFrame}>
          <span className={styles.tvScreen}>
            {isPlaying ? (
              <iframe
                className={styles.inlineVideo}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            ) : (
              <>
                <Image
                  className={styles.videoThumbnail}
                  src={video.thumbnailUrl}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 78vw, (max-width: 1100px) 38vw, 30rem"
                />
                <span className={styles.screenWarmth} aria-hidden="true" />
                <span className={styles.playButton} aria-hidden="true">
                  <span className={styles.playTriangle} />
                </span>
              </>
            )}
            <span className={styles.scanlines} aria-hidden="true" />
            <span className={styles.screenReflection} aria-hidden="true" />
          </span>

          <Image
            className={styles.crtImage}
            src="/assets/global/images/crt-bigger.webp"
            width={1132}
            height={866}
            alt=""
            aria-hidden="true"
            loading={index < 2 ? "eager" : "lazy"}
            sizes="(max-width: 700px) 96vw, (max-width: 1100px) 48vw, 37rem"
          />

          {!isPlaying ? (
            <button
              type="button"
              className={styles.tvActivateButton}
              aria-label={`Play ${video.title} inside the television`}
              onClick={() => onPlay(video)}
            />
          ) : null}
        </span>

        <button
          type="button"
          className={styles.videoTitleAction}
          aria-label={`Play ${video.title} inside the television`}
          onClick={() => onPlay(video)}
        >
          <TornPaperLabel as="span" tone="cream" className={styles.videoTitleLabel}>
            {video.title}
          </TornPaperLabel>
        </button>
      </div>

      <button
        type="button"
        className={styles.watchButton}
        aria-label={`Watch ${video.title} now`}
        onClick={() => onPlay(video)}
      >
        <span>Watch now</span>
        <span className={styles.watchArrow} aria-hidden="true" />
      </button>
    </article>
  );
}
