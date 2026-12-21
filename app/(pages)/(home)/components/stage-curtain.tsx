"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

const poster = "/assets/home/images/stage-stop-motion-poster.webp";

export default function StageCurtain({ children }: { children: ReactNode }) {
  const video = useRef<HTMLVideoElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const movie = video.current;
    if (!movie || !isOpen) return;

    let isVisible = false;

    const syncPlayback = () => {
      if (isVisible && !document.hidden) {
        void movie.play().catch(() => {});
      } else {
        movie.pause();
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(movie);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      movie.pause();
    };
  }, [isOpen]);

  return (
    <div className="home__stage-aperture" data-open={isOpen || undefined} data-playing={isPlaying || undefined}>
      <div className="home__stage-screen">
        <video
          ref={video}
          onPlaying={() => setIsPlaying(true)}
          onError={() => setIsPlaying(false)}
          src="/assets/epk/media/my-stop-motion-movie.mp4"
          poster={poster}
          preload="metadata"
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      </div>
      <div className="home__stage-curtain home__stage-curtain--left" aria-hidden="true">{children}</div>
      <div className="home__stage-curtain home__stage-curtain--right" aria-hidden="true">{children}</div>
      <button
        type="button"
        aria-label="Reveal stop-motion animation"
        aria-pressed={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      />
    </div>
  );
}
