import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Bodoni_Moda, Courier_Prime } from "next/font/google";
import epkHeader from "@/app/(pages)/epk/assets/images/epk.webp";
import pressPhotosHeader from "@/app/(pages)/epk/assets/images/press-photos.webp";
import greenRippedPaper from "@/app/(pages)/epk/assets/images/green-ripped-paper.webp";
import pinkRippedPaper from "@/app/global/assets/images/pink-ripped-paper.webp";
import pinnedPaper from "@/app/(pages)/epk/assets/images/paper-with-pin.webp";
import pinnedStoryPaper from "@/app/(pages)/epk/assets/images/paper-with-pin-2.webp";
import redRippedPaper from "@/app/(pages)/epk/assets/images/red-ripped-papers.webp";
import socialImage from "@/app/(pages)/epk/assets/images/rivkala-creditmarianapires-4.webp";
import yellowRippedPaper from "@/app/(pages)/epk/assets/images/yellow-ripped-paper.webp";
import {
  getBioCore,
  getEpkPdf,
  getEpkPhotoSlots,
} from "@/backend/services/content";
import { epkStatic } from "@/backend/config/defaults";
import SiteNav from "@/app/global/components/site-nav";
import styles from "@/app/(pages)/epk/styles/epk-page.module.css";
import KitSignupForm from "@/app/(pages)/epk/components/kit-signup-form";

const bodoniModa = Bodoni_Moda({
  variable: "--font-epk-serif",
  subsets: ["latin"],
  weight: "variable",
});

const courierPrime = Courier_Prime({
  variable: "--font-epk-typewriter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Electronic Press Kit | Rivkala",
  description:
    "Rivkala's official electronic press kit: biography, selected credits, music, video, press photography and booking contact.",
  openGraph: {
    title: "Rivkala - Electronic Press Kit",
    description:
      "Biography, selected credits, music, video, press photography and booking contact for Rivkala.",
    type: "website",
    images: [
      {
        url: socialImage.src,
        width: socialImage.width,
        height: socialImage.height,
        alt: "Rivkala press portrait by Mariana Pires",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rivkala - Electronic Press Kit",
    description:
      "Biography, selected credits, music, video, press photography and booking contact.",
    images: [socialImage.src],
  },
};

function ActionLink({
  children,
  className = "",
  ...props
}: React.ComponentProps<"a">) {
  return (
    <a className={`${styles.action} ${className}`} {...props}>
      {children}
    </a>
  );
}

function pressPreview(src: string) {
  const id = src.match(/^\/IMAGES(?:%20| )OF(?:%20| )ME\/Rivkala-creditMarianaPires-([2-5])\.jpg$/)?.[1];
  if (!id) return src;
  const section = id === "3" ? "global" : "epk";
  return `/assets/${section}/images/rivkala-creditmarianapires-${id}.webp`;
}

export const dynamic = "force-dynamic";

export default async function EpkPage() {
  const [bio, pdf, pressPhotos] = await Promise.all([
    getBioCore(),
    getEpkPdf(),
    getEpkPhotoSlots(),
  ]);

  return (
    <main className={`${styles.page} ${bodoniModa.variable} ${courierPrime.variable}`}>
      <video
        className={styles.videoBackground}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
      >
        <source src="/assets/epk/media/my-stop-motion-movie.mp4" type="video/mp4" />
      </video>
      <div className={styles.wall} aria-hidden="true" />

      <header className={`site-masthead ${styles.siteHeader}`}>
        <SiteNav />
      </header>

      <div className={styles.epkHeader}>
        <Image
          src={epkHeader}
          alt="EPK"
          priority
          sizes="(max-width: 760px) 94vw, 54rem"
        />
      </div>

      <section className={styles.hero} aria-labelledby="epk-title">
        <div className={styles.heroCopy}>
          <Image
            className={styles.heroPaperTexture}
            src={pinnedPaper}
            alt=""
            fill
            priority
            sizes="(max-width: 760px) calc(100vw - 1.5rem), 44vw"
          />
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Official electronic press kit</p>
            <h1 id="epk-title">Rivkala</h1>
            <p className={styles.pronunciation}>
              {bio.pronunciation} <span>·</span> {bio.pronouns}
            </p>
            <p className={styles.strapline}>{bio.strapline}</p>
            <p className={styles.heroIntro}>{bio.shortBio}</p>

            <nav className={styles.heroActions} aria-label="EPK actions">
              <ActionLink
                className={styles.actionDark}
                href={pdf.href}
                download={pdf.downloadName}
              >
                Download PDF
              </ActionLink>
              <ActionLink href={`mailto:${epkStatic.contactEmail}`}>
                Book / press
              </ActionLink>
            </nav>
          </div>
        </div>
      </section>

      <section className={styles.quotes} aria-label="Selected press quotes">
        {epkStatic.quotes.map((quote, index) => (
          <figure
            className={styles.quote}
            style={{ "--quote-index": index } as React.CSSProperties}
            key={quote.text}
          >
            {index === 0 ? (
              <Image
                className={styles.quotePaperTexture}
                src={pinkRippedPaper}
                alt=""
                fill
                sizes="(max-width: 760px) calc(100vw - 2rem), 28rem"
              />
            ) : null}
            {index === 1 ? (
              <Image
                className={styles.quotePaperTexture}
                src={redRippedPaper}
                alt=""
                fill
                sizes="(max-width: 760px) calc(100vw - 2rem), 28rem"
              />
            ) : null}
            {index === 2 ? (
              <Image
                className={styles.quotePaperTexture}
                src={yellowRippedPaper}
                alt=""
                fill
                sizes="(max-width: 760px) calc(100vw - 2rem), 28rem"
              />
            ) : null}
            <blockquote>&quot;{quote.text}&quot;</blockquote>
            <figcaption>- {quote.source}</figcaption>
          </figure>
        ))}
      </section>

      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.storyPaper}>
          <Image
            className={styles.storyPaperTexture}
            src={pinnedStoryPaper}
            alt=""
            fill
            sizes="(max-width: 760px) calc(100vw - 2rem), 46rem"
          />
          <p className={styles.sectionKicker}>The story so far</p>
          <h2 id="story-title">Cabaret with teeth.</h2>
          <p>{bio.shortBio}</p>
          <details className={styles.bioDisclosure}>
            <summary>Read full bio</summary>
            <div className={styles.longBio}>
              {bio.longBio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        </div>

        <div className={styles.proof} aria-labelledby="proof-title">
          <Image
            className={styles.proofPaperTexture}
            src={greenRippedPaper}
            alt=""
            fill
            sizes="(max-width: 760px) calc(100vw - 2rem), 32rem"
          />
          <h2 id="proof-title">Selected credits</h2>
          <ul>
            {epkStatic.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.photos} aria-labelledby="photos-title">
        <div className={styles.photosHeading}>
          <h2 className="sr-only" id="photos-title">
            Press photos
          </h2>
          <Image
            className={styles.photosTitle}
            src={pressPhotosHeader}
            alt=""
            aria-hidden="true"
            sizes="(max-width: 760px) 72vw, 34rem"
          />
        </div>

        <div className={styles.photoGrid} id="press-photo-grid">
          {pressPhotos.map((photo, index) => (
            <figure
              className={styles.photoCard}
              style={{ "--photo-index": index } as React.CSSProperties}
              key={photo.label}
            >
              <div className={styles.photoImage}>
                <Image
                  src={pressPreview(photo.src)}
                  alt={photo.alt}
                  fill
                  unoptimized={photo.src.startsWith("/api/media/")}
                  sizes="(max-width: 620px) calc(100vw - 4rem), (max-width: 1000px) 42vw, 24rem"
                />
              </div>
              <figcaption>
                <span>
                  <strong>{photo.label}</strong>
                  {photo.credit}
                </span>
                <a href={photo.src} download={photo.download_name}>
                  Download
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <div className={styles.contactDetails}>
          <p className={styles.sectionKicker}>Bookings · press · collaborations</p>
          <h2 id="contact-title">Bring Rivkala into the room.</h2>
          <a className={styles.email} href={`mailto:${epkStatic.contactEmail}`}>
            {epkStatic.contactEmail}
          </a>
        </div>
        <div className={styles.contactSignup}>
          <nav className={styles.contactActions} aria-label="Professional contact options">
            <ActionLink
              className={styles.actionCream}
              href={`mailto:${epkStatic.contactEmail}`}
            >
              Email directly
            </ActionLink>
            <Link className={`${styles.action} ${styles.actionCream}`} href="/contact">
              Contact page
            </Link>
            <ActionLink
              className={styles.actionOutline}
              href={pdf.href}
              download={pdf.downloadName}
            >
              Download PDF
            </ActionLink>
          </nav>
          <KitSignupForm />
        </div>
      </section>
    </main>
  );
}
