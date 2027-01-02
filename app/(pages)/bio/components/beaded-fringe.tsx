"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import fringe from "../assets/images/epk-fringe.webp";
import styles from "../styles/bio-page.module.css";

export default function BeadedFringe() {
  const source = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = source.current;
    const canvas = overlay.current;
    if (!image || !canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let visible = false;
    let version = 0;

    function sync() {
      const current = ++version;
      dispose?.();
      dispose = undefined;
      if (!visible || motion.matches || !image || !canvas) return;

      Promise.all([image.decode(), import("./fringe-motion")])
        .then(([, { animateFringe }]) => {
          if (current === version) dispose = animateFringe(image, canvas);
        })
        .catch(() => {
          // The complete static artwork stays visible if animation cannot load.
        });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(image);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      version++;
      dispose?.();
    };
  }, []);

  return (
    <>
      <Image ref={source} src={fringe} alt="" unoptimized loading="eager" />
      <canvas ref={overlay} className={styles.fringe} aria-hidden="true" />
    </>
  );
}
