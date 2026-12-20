"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import tealTape from "../assets/images/decor/release-tape-teal.webp";
import oliveTape from "../assets/images/decor/release-tape-olive.webp";
import styles from "../styles/featured-releases.module.css";

type Release = {
  id: string;
  title: string;
  cover: string;
  alt: string;
  tracks: { title: string; src: string }[];
};

export default function FeaturedReleasePlayer({ releases }: { releases: Release[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [active, setActive] = useState<{ releaseId: string; index: number } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  async function play(release: Release, index: number) {
    const audio = audioRef.current;
    const track = release.tracks[index];
    if (!audio || !track) return;

    setError("");
    if (active?.releaseId !== release.id || active.index !== index) {
      audio.src = track.src;
      setActive({ releaseId: release.id, index });
      setTime(0);
      setDuration(0);
    }

    try {
      await audio.play();
    } catch (cause) {
      if (cause instanceof DOMException && cause.name === "AbortError") return;
      setError("This track could not be played.");
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;
          setDuration(Number.isFinite(value) ? value : 0);
        }}
        onError={() => {
          setPlaying(false);
          setError("This track could not be played.");
        }}
        onEnded={() => {
          const release = releases.find((item) => item.id === active?.releaseId);
          if (release && active && active.index + 1 < release.tracks.length) {
            void play(release, active.index + 1);
          } else {
            setPlaying(false);
          }
        }}
      />
      {releases.map((release) => {
        const href = `/music#release-${release.id}`;
        const isEp = release.id === "crushed-velvet";
        const selected = active?.releaseId === release.id;
        const index = selected ? active.index : 0;
        const isPlaying = selected && playing;
        const canSeek = selected && duration > 0;
        const title = release.tracks[index]?.title ?? release.title;

        return (
          <article className={`${styles.releaseCard} ${isEp ? styles.ep : styles.single}`} key={release.id}>
            <Image
              className={styles.tape}
              src={isEp ? tealTape : oliveTape}
              alt=""
              sizes="120px"
            />
            <Link href={href} className={styles.coverLink} aria-label={`View ${release.title} on the Music page`}>
              <Image
                className={styles.cover}
                src={release.cover}
                alt={release.alt}
                width={800}
                height={800}
                sizes="(max-width: 760px) 80vw, 26vw"
                unoptimized={release.cover.startsWith("/api/media/")}
              />
            </Link>
            <div className={styles.footer}>
              <h3><Link href={href}>{release.title}{isEp && " (EP)"}</Link></h3>
              <div className={styles.player}>
                <input
                  type="range"
                  min={0}
                  max={canSeek ? duration : 0}
                  step={0.1}
                  value={canSeek ? Math.min(time, duration) : 0}
                  disabled={!canSeek}
                  className={styles.progress}
                  style={{ "--progress": `${canSeek ? Math.min(time / duration, 1) * 100 : 0}%` } as CSSProperties}
                  aria-label={`Seek in ${title}`}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    if (audioRef.current) audioRef.current.currentTime = value;
                    setTime(value);
                  }}
                />
                <div className={styles.controls}>
                  <button type="button" aria-label={`Previous track on ${release.title}`} disabled={index === 0} onClick={() => void play(release, index - 1)}>
                    <span aria-hidden="true">❚◀</span>
                  </button>
                  {release.tracks.length ? (
                    <button type="button" className={styles.play} aria-label={`${isPlaying ? "Pause" : "Play"} ${title}`} onClick={() => {
                      if (isPlaying) audioRef.current?.pause();
                      else void play(release, index);
                    }}>
                      <span aria-hidden="true">{isPlaying ? <span className={styles.pauseIcon} /> : "▶"}</span>
                    </button>
                  ) : (
                    <Link className={styles.play} href={href} aria-label={`Find ${release.title} on the Music page`}>
                      <span aria-hidden="true">▶</span>
                    </Link>
                  )}
                  <button type="button" aria-label={`Next track on ${release.title}`} disabled={index + 1 >= release.tracks.length} onClick={() => void play(release, index + 1)}>
                    <span aria-hidden="true">▶❚</span>
                  </button>
                </div>
              </div>
              <p className={styles.status} role="status">{selected ? error : ""}</p>
            </div>
          </article>
        );
      })}
    </>
  );
}
