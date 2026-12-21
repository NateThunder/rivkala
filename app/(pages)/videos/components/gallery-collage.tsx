"use client";

import { useState } from "react";
import type { VideoItem } from "@/backend/types/admin";
import Image from "next/image";
import tv from "../../(home)/assets/images/individual-assets/image34.webp";
import jewels from "../../(home)/assets/images/individual-assets/image47.webp";
import silver from "../../(home)/assets/images/individual-assets/image48.webp";
import scraps from "../../(home)/assets/images/individual-assets/image50.webp";
import strip from "../../(home)/assets/images/individual-assets/image51.webp";
import lamp from "../../(home)/assets/images/individual-assets/image52.webp";
import flowers from "../../(home)/assets/images/individual-assets/image53.webp";
import styles from "../styles/gallery.module.css";

const pictures = [
  { frame: tv, style: styles.tv },
  { frame: silver, style: styles.silver },
  { frame: jewels, style: styles.jewels },
];

export default function GalleryCollage({ videos }: { videos: VideoItem[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className={styles.wall}>
      <Image className={styles.lamp} src={lamp} alt="" sizes="36vw" />
      <h1 className={styles.title} aria-label="The Gallery">
        <span aria-hidden="true">
          <Image src={scraps} alt="" />
          t<b>H</b><i>e</i>
        </span>
        <span aria-hidden="true">
          <Image src={strip} alt="" />
          G<i>a</i><b>l</b><strong>L</strong><em>e</em><b>R</b><small>y</small>
        </span>
        <Image className={styles.flowers} src={flowers} alt="" />
      </h1>
      {videos.map((video, index) => {
        const { frame, style } = pictures[index % pictures.length];
        return (
          <figure key={video.id} className={style}>
            <Image className={styles.frame} src={frame} alt="" sizes="(max-width: 700px) 88vw, 40vw" />
            {activeId === video.id ? (
              <iframe
                className={styles.photo}
                title={video.title}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button
                className={styles.photo}
                type="button"
                aria-label={`Play ${video.title}`}
                title={video.title}
                onClick={() => setActiveId(video.id)}
              >
                <Image src={video.thumbnailUrl} alt="" fill unoptimized loading={index < 3 ? "eager" : "lazy"} />
              </button>
            )}
          </figure>
        );
      })}
      {!videos.length && <p>New transmissions soon.</p>}
    </div>
  );
}
