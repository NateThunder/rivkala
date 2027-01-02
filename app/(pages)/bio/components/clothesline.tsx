"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import peg from "../assets/images/clothes-peg.webp";
import styles from "../styles/bio-page.module.css";

export default function Clothesline({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    import("./clothesline-motion").then(({ hangPaper }) => {
      if (!cancelled) dispose = hangPaper(root);
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return (
    <div ref={stage} className={styles.line}>
      {children}
      <svg className={styles.cord} aria-hidden="true" fill="none">
        <defs>
          <pattern id="bio-twine" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="skewX(38)">
            <rect width="13" height="13" fill="#272623" />
            <rect width="6.5" height="13" fill="#efe6cf" />
            <rect width="1.5" height="13" fill="#b7aa93" />
          </pattern>
        </defs>
        <path stroke="transparent" strokeWidth="32" />
        <path stroke="#272623" strokeWidth="5" />
        <path stroke="url(#bio-twine)" strokeWidth="4" />
        <path stroke="#ffffff66" strokeWidth="1" transform="translate(0 -1)" />
      </svg>
      <span className={styles.peg} aria-hidden="true">
        <Image src={peg} alt="" fill unoptimized draggable={false} />
      </span>
    </div>
  );
}
