"use client";

import Image from "next/image";
import { useState } from "react";
import flower from "@/app/(pages)/videos/assets/images/flower.webp";
import fluffyBall from "@/app/(pages)/videos/assets/images/fluffy-ball.webp";
import gramps from "@/app/(pages)/videos/assets/images/gramps.webp";
import orangeTiles from "@/app/(pages)/videos/assets/images/orange-tiles.webp";
import rag from "@/app/(pages)/videos/assets/images/rag.webp";
import SiteNav from "@/app/global/components/site-nav";
import CRTVideoCard from "@/app/(pages)/videos/components/crt-video-card";
import TornPaperLabel from "@/app/(pages)/videos/components/torn-paper-label";
import type { VideoItem } from "@/backend/types/admin";
import styles from "@/app/(pages)/videos/styles/video-room.module.css";

type VideoRoomPageProps = {
  className?: string;
  videos: VideoItem[];
};

export default function VideoRoomPage({ className = "", videos }: VideoRoomPageProps) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  return (
    <main className={`${styles.page} ${className}`}>
      <div className={styles.wallTexture} aria-hidden="true" />

      <header className={styles.siteHeader}>
        <SiteNav />
      </header>

      <section className={styles.hero} aria-labelledby="tv-room-title">
        <div className={styles.heroCopy}>
          <TornPaperLabel
            as="h1"
            id="tv-room-title"
            tone="cream"
            className={styles.mainTitle}
          >
            TV Room
          </TornPaperLabel>

          <TornPaperLabel as="p" tone="pink" className={styles.subTitle}>
            All Videos
          </TornPaperLabel>
        </div>

        <div className={styles.heroDecor} aria-hidden="true">
          <Image className={styles.heroFlower} src={flower} alt="" sizes="10rem" />
          <Image className={styles.heroGramps} src={gramps} alt="" sizes="9rem" />
        </div>
      </section>

      <section className={styles.videoSection} aria-label="Rivkala videos">
        <div className={styles.videoCollage} aria-hidden="true">
          <Image className={styles.collageTiles} src={orangeTiles} alt="" sizes="18rem" />
          <Image className={styles.collageRag} src={rag} alt="" sizes="17rem" />
          <Image className={styles.collageBall} src={fluffyBall} alt="" sizes="9rem" />
          <Image className={styles.collageGramps} src={gramps} alt="" sizes="11rem" />
        </div>

        {videos.length ? (
          <div className={styles.videoGrid}>
            {videos.map((video, index) => (
              <CRTVideoCard
                key={video.id}
                index={index}
                isPlaying={activeVideoId === video.id}
                video={video}
                onPlay={(selectedVideo) => setActiveVideoId(selectedVideo.id)}
              />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>New transmissions soon.</div>
        )}
      </section>
    </main>
  );
}
