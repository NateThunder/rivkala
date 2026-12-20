import type { Metadata } from "next";
import Image from "next/image";
import { Bodoni_Moda } from "next/font/google";
import SectionPage from "@/app/global/components/section-page";
import { getBioCore } from "@/backend/services/content";
import BioPosterParallax from "@/app/(pages)/bio/components/bio-poster-parallax";
import styles from "@/app/(pages)/bio/styles/bio-page.module.css";

import edgeFigure from "@/app/global/assets/images/untitled-artwork-3.webp";
import edgeLamp from "@/app/global/assets/images/untitled-artwork-4.webp";
import edgeEyelashes from "@/app/global/assets/images/untitled-artwork-5.webp";
import edgeEyeLips from "@/app/global/assets/images/untitled-artwork-6.webp";
import edgeFace from "@/app/(pages)/bio/assets/images/untitled-artwork-7.webp";
import autograph from "@/app/(pages)/bio/assets/images/autograph.webp";

const serif = Bodoni_Moda({
  variable: "--font-bio-serif",
  subsets: ["latin"],
  weight: "variable",
});

export const metadata: Metadata = {
  title: "Bio | Rivkala",
  description:
    "Meet Rivkala, a singer and storyteller weaving vintage soul with bold theatrical flair.",
};

export const dynamic = "force-dynamic";

export default async function BioPage() {
  const bio = await getBioCore();

  return (
    <SectionPage title="Rivkala" variant="contact">
      <div className={`${styles.page} ${serif.variable}`}>
        <BioPosterParallax className={styles.poster}>
          <div
            className={`${styles.lampFrame} ${styles.lampLeft}`}
            aria-hidden="true"
          >
            <Image
              src={edgeFigure}
              alt=""
              fill
              sizes="(max-width: 900px) 22vw, 14rem"
              priority
            />
          </div>

          <div
            className={`${styles.edgeCollage} ${styles.edgeLamp}`}
            aria-hidden="true"
          >
            <Image
              src={edgeLamp}
              alt=""
              sizes="(max-width: 820px) 34vw, (max-width: 1100px) 24vw, 19rem"
            />
          </div>

          <div
            className={`${styles.edgeCollage} ${styles.edgeFace}`}
            aria-hidden="true"
          >
            <Image
              src={edgeFace}
              alt=""
              sizes="(max-width: 820px) 52vw, (max-width: 1100px) 28vw, 23rem"
            />
          </div>

          <div
            className={`${styles.edgeCollage} ${styles.mobileBottomCollage} ${styles.bottomEyelashes}`}
            aria-hidden="true"
          >
            <Image
              src={edgeEyelashes}
              alt=""
              sizes="(max-width: 820px) 34vw, 1px"
            />
          </div>

          <div
            className={`${styles.edgeCollage} ${styles.mobileBottomCollage} ${styles.bottomEyeLips}`}
            aria-hidden="true"
          >
            <Image
              src={edgeEyeLips}
              alt=""
              sizes="(max-width: 820px) 38vw, 1px"
            />
          </div>

          <section className={styles.titleBlock} aria-labelledby="bio-title">
            <h2 id="bio-title" className="sr-only">
              Rivkala biography
            </h2>
            <Image
              className={styles.signature}
              src={autograph}
              alt=""
              priority
              sizes="(max-width: 820px) calc(100vw - 3rem), 43rem"
            />

            <p className={styles.pronunciation}>
              <span>{bio.pronunciation}</span>
              <span className={styles.pronouns}>{bio.pronouns}</span>
            </p>
          </section>

          <section className={styles.copyBlock} aria-label="Biography">
            <p>
              <strong>{bio.strapline},</strong> {bio.shortBio}
            </p>

            {bio.longBio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        </BioPosterParallax>
      </div>
    </SectionPage>
  );
}
