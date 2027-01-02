"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryItem } from "@/backend/config/gallery";
import wall from "../assets/images/gallery/gallery-wall.webp";
import styles from "../styles/gallery.module.css";

// Openings on the 1190 × 1580 artwork, with a little bleed behind each frame.
const openings = [
  [135, 231, 184, 234],
  [435, 215, 254, 159],
  [785, 214, 265, 177],
  [188, 592, 170, 242],
  [533, 514, 389, 244],
  [152, 986, 236, 181],
  [523, 928, 139, 176],
  [793, 897, 193, 244],
  [216, 1311, 263, 190],
  [655, 1268, 303, 226],
];

export default function GalleryCollage({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  return (
    <>
      {[0, openings.length].map((start) => (
        <div key={start} className={styles.wall}>
          {items.slice(start, start + openings.length).map((item, index) => {
            const [x, y, width, height] = openings[index];
            const position = {
              left: `${100 * x / 1190}%`, top: `${100 * y / 1580}%`,
              width: `${100 * width / 1190}%`, height: `${100 * height / 1580}%`,
            };
            if (item.videoId && playing === item.slot) {
              return (
                <div key={item.slot} className={styles.player} style={position}>
                  <iframe
                    title={item.caption}
                    src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    loading="eager"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              );
            }
            return (
              <button
                key={item.slot}
                type="button"
                className={styles.opening}
                style={position}
                aria-label={`${item.videoId ? "Play" : "View"} ${item.caption}`}
                aria-haspopup={item.videoId ? undefined : "dialog"}
                onClick={() => {
                  setPlaying(item.videoId ? item.slot : null);
                  if (item.videoId) return;
                  setSelected(item);
                  dialog.current?.showModal();
                }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes={`min(${Math.ceil(width / 11.9)}vw, ${width}px)`}
                  loading={item.slot <= 3 ? "eager" : "lazy"}
                />
                {item.videoId && (
                  <svg className={styles.youtube} viewBox="0 0 28 20" aria-hidden="true">
                    <rect width="28" height="20" rx="5" fill="#ff0033" />
                    <path d="M11 5.5v9l8-4.5z" fill="white" />
                  </svg>
                )}
              </button>
            );
          })}
          <Image
            className={styles.frames}
            src={wall}
            alt=""
            sizes="(max-width: 1190px) 100vw, 1190px"
            loading={start === 0 ? "eager" : "lazy"}
            fetchPriority={start === 0 ? "high" : "auto"}
          />
        </div>
      ))}
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-labelledby="gallery-caption"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button type="button" className={styles.close} aria-label="Close viewer" onClick={() => dialog.current?.close()}>
          ×
        </button>
        {selected && (
          <figure>
            <div className={styles.fullPhoto}>
              <Image src={selected.image} alt={selected.caption} fill sizes="94vw" loading="eager" />
            </div>
            <figcaption id="gallery-caption">{selected.caption}</figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
