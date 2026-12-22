"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MathUtils } from "three";
import body from "../assets/images/lamp-body.webp";
import handle from "../assets/images/lamp-handle.webp";
import styles from "../styles/music-page.module.css";

const SCROLL_DISTANCE = 60;

export default function MusicLamp() {
  const [lit, setLit] = useState(false);
  const handleElement = useRef<HTMLDivElement>(null);
  const manualPull = useRef<(() => void) | null>(null);

  useEffect(() => {
    const element = handleElement.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lastScrollY = Math.max(0, window.scrollY);
    let lowestScrollY = lastScrollY;
    let autoLight = true;
    let frame = 0;
    let previousTime = 0;
    let extension = 0;
    let speed = 0;
    let sway = 0;
    let swaySpeed = 0;

    function animate(time: number) {
      const elapsed = Math.min((time - previousTime) / 1000, 1 / 30);
      previousTime = time;
      speed = MathUtils.damp(speed - 215 * extension * elapsed, 0, 12, elapsed);
      swaySpeed = MathUtils.damp(swaySpeed - 98 * sway * elapsed, 0, 7, elapsed);
      extension += speed * elapsed;
      sway += swaySpeed * elapsed;

      if (motion.matches || (
        Math.abs(extension) < 0.001 && Math.abs(speed) < 0.015 &&
        Math.abs(sway) < 0.05 && Math.abs(swaySpeed) < 0.3
      )) {
        frame = 0;
        extension = speed = sway = swaySpeed = 0;
        element?.removeAttribute("style");
        return;
      }

      element?.style.setProperty("--pull-distance", `${extension * 100}%`);
      element?.style.setProperty("--cord-scale", String(1 + extension / 0.44));
      element?.style.setProperty("--handle-sway", `${sway}deg`);
      frame = requestAnimationFrame(animate);
    }

    function tug(verticalImpulse: number, swayImpulse: number) {
      if (motion.matches) return;
      speed = MathUtils.clamp(speed + verticalImpulse, -4, 12);
      swaySpeed = MathUtils.clamp(swaySpeed + swayImpulse, -100, 100);
      if (frame) return;
      previousTime = performance.now();
      frame = requestAnimationFrame(animate);
    }

    function onScroll() {
      const scrollY = Math.max(0, window.scrollY);
      const delta = scrollY - lastScrollY;
      lastScrollY = scrollY;
      lowestScrollY = Math.min(lowestScrollY, scrollY);

      if (autoLight && scrollY - lowestScrollY >= SCROLL_DISTANCE) {
        autoLight = false;
        tug(9, 45);
        setLit(true);
        return;
      }

      if (!delta || motion.matches) return;
      const bounds = element?.getBoundingClientRect();
      if (bounds && bounds.bottom > 0 && bounds.top < window.innerHeight) {
        const impulse = MathUtils.clamp(delta, -35, 35);
        tug(impulse * 0.035, impulse * 0.68);
      }
    }

    manualPull.current = () => {
      autoLight = false;
      tug(11, 55);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      manualPull.current = null;
    };
  }, []);

  function toggleLamp() {
    manualPull.current?.();
    setLit((previous) => !previous);
  }

  return (
    <div className={styles.lamp} data-lit={lit}>
      <div className={styles.lampGlow} aria-hidden="true" />
      <Image className={styles.lampBody} src={body} alt="" unoptimized />
      <Image className={styles.lampShadeLight} src={body} alt="" unoptimized />
      <div className={styles.lampHandle} ref={handleElement}>
        <Image className={styles.lampCord} src={handle} alt="" unoptimized />
        <Image className={styles.lampGrip} src={handle} alt="" unoptimized />
      </div>
      <button
        className={styles.lampSwitch}
        type="button"
        aria-label="Lamp"
        aria-pressed={lit}
        onClick={toggleLamp}
      />
    </div>
  );
}
