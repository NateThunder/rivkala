import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import KitSignupForm from "@/app/global/components/kit-signup-form";
import SiteNav from "@/app/global/components/site-nav";
import { epkStatic } from "@/backend/config/defaults";
import { getEpkPdf } from "@/backend/services/content";
import BioPosterParallax from "./components/bio-poster-parallax";
import title from "./assets/images/about-title-4k.webp";
import showgirl from "@/app/global/assets/images/untitled-artwork-3.webp";
import Clothesline from "./components/clothesline";
import BeadedFringe from "./components/beaded-fringe";
import epkHeader from "../epk/assets/images/epk.webp";
import notionPaper from "./assets/images/notion-paper.webp";
import notionPortrait from "../epk/assets/images/rivkala-creditmarianapires-4.webp";
import podcast from "./assets/images/podcast-cover.webp";
import play from "./assets/images/play.webp";
import jazzNews from "./assets/images/jazz-news.webp";
import jazzNorth from "./assets/images/jazz-north.webp";
import { accolades } from "@/app/global/accolades";
import eyes from "../(home)/assets/images/decor/surreal-eyes-lips-collage.webp";
import matchbook from "../(home)/assets/images/decor/crushed-velvet-matchbook.webp";
import newsprint from "./assets/images/newsprint.webp";
import photos from "../epk/assets/images/press-photos.webp";
import styles from "./styles/bio-page.module.css";

export const metadata: Metadata = {
  title: "About | Rivkala",
  description:
    "Meet Rivkala, Northern songstress, showgirl and storyteller. Explore her cabaret, performance highlights, interviews and press photos.",
};

export const dynamic = "force-dynamic";

function Badge({ name }: { name: keyof typeof accolades }) {
  const { texture, logo, alt } = accolades[name];
  return (
    <span className={`${styles.badge} ${styles[name]}`}>
      <Image src={texture} alt="" fill sizes="(max-width: 900px) 20vw, 11vw" />
      <Image src={logo} alt={alt} sizes="(max-width: 900px) 20vw, 11vw" />
    </span>
  );
}

function Highlights() {
  return (
    <div className={styles.credits}>
      <section className={styles.spotlight}>
        <Image className={styles.newsprint} src={newsprint} alt="" sizes="(max-width: 900px) 85vw, 40vw" />
        <Badge name="iscl" />
        <Badge name="youth" />
        <Badge name="northern" />
        <div>
          <h2>spotlight on...</h2>
          <p>Finalist: International Songwriting Competition 2026</p>
          <p>Finalist: Best New Jazz/Funk/Soul Act 2026, NOTION magazine</p>
          <p>Youth Music Awards 2025</p>
          <ul>
            <li>Winner: Best Music Video (Chess)</li>
            <li>Finalist: Best Lyrics (Chess)</li>
          </ul>
        </div>
      </section>
      <section className={styles.highlights}>
        <Image className={styles.matchbook} src={matchbook} alt="" sizes="(max-width: 900px) 22vw, 14vw" />
        <Badge name="proms" />
        <h2>...the highlights</h2>
        <p>BBC Introducing “One To Watch” 2025<br />Youth Music “One To Watch” 2026</p>
        <p>Youth Music Next Gen Artist 2025<br />Drake Music Emergent Artist 2023</p>
        <p>Selected for Jazz North, Northern Line 2026</p>
        <div>
          <h3>Performance highlights:</h3>
          <ul>
            <li>BBC Proms 2025 – inaugural BBC Radio 3 ‘Round Midnight Prom</li>
            <li>BBC Proms 2024 – Headlining BBC Introducing Stage</li>
            <li>MOBO Fringe Festival 2025</li>
          </ul>
        </div>
      </section>
    </div>
  );
}

function Interviews() {
  return (
    <section className={styles.press} aria-label="Interviews and press">
      <Clothesline>
        <a
          className={styles.notion}
          href="https://notion.online/rivkala-refuses-to-be-defined"
        >
          <Image className={styles.backing} src={newsprint} alt="" sizes="(max-width: 900px) 58vw, 34vw" />
          <Image className={styles.portrait} src={notionPortrait} alt="" sizes="(max-width: 900px) 40vw, 24vw" />
          <Image className={styles.paper} src={notionPaper} alt="" unoptimized />
          <span className={styles.publication}>Notion</span>
          <h2>Rivkala refuses<br />to be defined</h2>
          <p>
            Rivkala is no ordinary jazz musician. Often taking to the stage in
            great batting eyelashes, an austere pencil moustache and a
            showgirl-cum-businessman wardrobe, the Newcastle-based...
          </p>
          <strong>Read more</strong>
        </a>
      </Clothesline>
      <a
        className={styles.podcast}
        href="https://open.spotify.com/episode/0Y2Zs0kfTs1ITaUNIxSngF"
        aria-label="Listen to Rivkala on the Glasshouse podcast Music Lives Here"
      >
        <h2>Music Lives Here <span>Glasshouse Podcast</span> <span>Interview</span></h2>
        <Image className={styles.cover} src={podcast} alt="" sizes="(min-width: 901px) 24vw, 44vw" />
        <span className={styles.listen}>
          <Image src={play} alt="" sizes="(min-width: 901px) 9vw, 16vw" />
          Listen<br />here
        </span>
      </a>
      <a
        className={styles.news}
        href="https://ukjazznews.com/bbc-proms-round-midnight-with-soweto-kinch-theo-croker/"
        aria-label="Read the UK Jazz News review of the BBC Proms ‘Round Midnight concert"
      >
        <Image src={jazzNews} alt="" sizes="(min-width: 901px) 40vw, 71vw" />
        <strong>Read more</strong>
      </a>
      <a className={styles.north} href="https://www.jazznorth.org/news/artists-guide-jazzahead-2026">
        <Image
          src={jazzNorth}
          alt="Jazz North – An Artist’s Guide to International Networking at jazzahead!"
          sizes="(min-width: 901px) 65vw, 87vw"
        />
      </a>
      <Image className={styles.eyes} src={eyes} alt="" sizes="(min-width: 901px) 22vw, 26vw" />
      <Link className={styles.photos} href="/epk#press-photo-grid">
        <Image src={photos} alt="Press photos" sizes="(min-width: 901px) 55vw, 80vw" />
      </Link>
    </section>
  );
}

export default async function BioPage() {
  const pdf = await getEpkPdf();
  const mailto = `mailto:${epkStatic.contactEmail}`;

  return (
    <main className={styles.page}>
      <header className="site-masthead">
        <SiteNav />
      </header>
      <BioPosterParallax className={styles.poster}>
        <div className={styles.intro}>
          <h1 id="bio-title">
            <Image
              src={title}
              alt="About Rivkala"
              sizes="(min-width: 94rem) 26.32rem, (min-width: 901px) 28vw, 47vw"
              loading="eager"
            />
          </h1>
          <div className={styles.download}>
            <BeadedFringe />
            <a href={pdf.href} download={pdf.downloadName} aria-label="Download EPK">
              download
              <Image src={epkHeader} alt="" sizes="(min-width: 901px) 22vw, 28vw" loading="eager" />
            </a>
          </div>
          <Image className={styles.figure} src={showgirl} alt="" sizes="(min-width: 901px) 26vw, 43vw" loading="eager" />
          <section className={styles.bio} aria-label="Biography">
            <h2><span>showgirl,</span> <span>singer,</span> <span>storyteller...</span></h2>
            <p>
              Known for soulful grooves and campy, tongue-in-cheek sensibility,
              Northern songstress, Rivkala invites audiences to explore their
              shadows within her bitter and twisted cabaret, under the glow of
              her infamous fringed lamp, Lucille.
            </p>
            <p>
              With influences including Jill Scott, Amy Winehouse and Carole King,
              Rivkala blends jazz, soul, funk, hip-hop and klezmer, applying a
              surrealist collage philosophy to every aspect of her creative life.
            </p>
          </section>
          <p className={styles.ethos}>
            With her collaborators, her audiences and ultimately herself, she is
            guided by the intrinsic ethos of her chosen moniker, Rivkala, meaning
            ‘to connect’.
          </p>
        </div>
        <Highlights />
        <Interviews />
        <footer className={styles.contact}>
          <div>
            <p>Bookings · Press · Collaborations</p>
            <h2>Bring Rivkala into the room.</h2>
            <a href={mailto}>{epkStatic.contactEmail}</a>
          </div>
          <div>
            <nav aria-label="Professional contact options">
              <a href={mailto}>Email directly</a>
              <Link href="/contact">Contact page</Link>
              <a href={pdf.href} download={pdf.downloadName}>Download PDF</a>
            </nav>
            <KitSignupForm />
          </div>
        </footer>
      </BioPosterParallax>
    </main>
  );
}
