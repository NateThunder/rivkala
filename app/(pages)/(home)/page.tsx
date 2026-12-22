import { MotionFrame } from "./components/featured-releases-collage";
import silverFrame from "@/app/(pages)/(home)/assets/images/frame-silver.webp";
import goldFrame from "@/app/(pages)/(home)/assets/images/frame-gold.webp";
import blueFrame from "@/app/(pages)/(home)/assets/images/frame-blue.webp";
import jewelsFrame from "@/app/(pages)/(home)/assets/images/frame-jewels.webp";
import Image from "next/image";
import "@/app/(pages)/(home)/styles/home.css";
import portrait from "@/app/(pages)/(home)/assets/images/hero-portrait.webp";
import headline from "@/app/(pages)/(home)/assets/images/home-headline.webp";
import zebraTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image5.webp";
import denimTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image6.webp";
import youthTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image7.webp";
import leopardTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image8.webp";
import promsLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image9.webp";
import isclLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image10.webp";
import youthLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image11.webp";
import northernLiveLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image12.webp";
import theatreFrame from "@/app/(pages)/(home)/assets/images/stage-frame.webp";
import FeaturedReleases from "@/app/(pages)/(home)/components/featured-releases";
import FeaturedVideo from "@/app/(pages)/(home)/components/featured-video";
import HomeAccolades from "@/app/(pages)/(home)/components/home-accolades";
import StageArt from "./components/stage-art";
import StageCurtain from "./components/stage-curtain";
import curtainArt from "./assets/images/stage-curtain.webp";
import SiteNav from "@/app/global/components/site-nav";
import { defaultBioCore } from "@/backend/config/defaults";

const accolades = [
  {
    className: "home__accolade--northern",
    texture: zebraTexture,
    logo: northernLiveLogo,
    alt: "Northern Live",
  },
  {
    className: "home__accolade--youth",
    texture: youthTexture,
    logo: youthLogo,
    alt: "Youth Music Awards 2025",
  },
  {
    className: "home__accolade--iscl",
    texture: denimTexture,
    logo: isclLogo,
    alt: "International Songwriting Competition 2025 finalist",
  },
  {
    className: "home__accolade--proms",
    texture: leopardTexture,
    logo: promsLogo,
    alt: "BBC Proms",
  },
];

export const dynamic = "force-dynamic";

export default function HomeView() {
  return (
    <main className="home">
      <section className="home__hero" aria-labelledby="home-title">
        <header className="site-masthead home__masthead">
          <SiteNav />
        </header>

        <div className="home__hero-copy">
          <h1 id="home-title" className="home__headline">
            <Image
              src={headline}
              alt="Showgirl, Singer and Storyteller…"
              sizes="(min-width: 70rem) min(33.6vw, 34.4rem), (min-width: 48rem) clamp(45.6vw, 39.2svh, 52vw), min(73.6vw, 20rem)"
              loading="eager"
            />
          </h1>
        </div>

        <div className="home__portrait-collage" aria-hidden="true">
          <Image
            className="home__portrait-image"
            src={portrait}
            alt=""
            fetchPriority="high"
            sizes="(min-width: 70rem) clamp(33.6rem, 42.24vw, 50.7rem), (min-width: 48rem) clamp(51vw, 49svh, 64vw), min(91.2vw, 28.8rem)"
          />
        </div>

        <HomeAccolades>
          {accolades.map(({ className, texture, logo, alt }) => (
            <div className={`home__accolade ${className}`} key={alt}>
              <Image className="home__accolade-texture" src={texture} alt="" fill sizes="(min-width: 48rem) 15vw, min(28vw, 9rem)" />
              <Image className="home__accolade-logo" src={logo} alt={alt} sizes="(min-width: 48rem) 17vw, min(31vw, 10.1rem)" />
            </div>
          ))}
        </HomeAccolades>
      </section>

      <section className="home__stage" aria-label="About Rivkala and press">
        <div className="home__theatre-frame">
          <StageCurtain>
            <StageArt image={curtainArt} />
          </StageCurtain>
          <StageArt image={theatreFrame} />
        </div>
        <div className="home__frames">
          <MotionFrame as="blockquote" className="home__frame home__frame--silver">
            <Image src={silverFrame} alt="" sizes="(max-width: 700px) 66vw, 34vw" />
            <span>&ldquo;The funkiest cabaret I&rsquo;ve ever been invited to.&rdquo;<br />Soweto Kinch</span>
          </MotionFrame>
          <MotionFrame className="home__frame home__frame--gold">
            <Image src={goldFrame} alt="" sizes="(max-width: 700px) 86vw, 42vw" />
            <span>{defaultBioCore.shortBio}</span>
          </MotionFrame>
          <MotionFrame as="blockquote" className="home__frame home__frame--blue">
            <Image src={blueFrame} alt="" sizes="(max-width: 700px) 92vw, 34vw" />
            <span>
              “With a striking stage presence that harks back to the grand age of cabaret she stands out from other post-Winehouse singer-songwriters…”
              <a href="https://ukjazznews.com/bbc-proms-round-midnight-with-soweto-kinch-theo-croker/">Frank Graham, UK Jazz News</a>
            </span>
          </MotionFrame>
          <MotionFrame as="blockquote" className="home__frame home__frame--jewels">
            <Image src={jewelsFrame} alt="" sizes="(max-width: 700px) 64vw, 24vw" />
            <span>
              “Rivkala is no ordinary jazz musician.”
              <a href="https://notion.online/rivkala-refuses-to-be-defined/">NOTION</a>
            </span>
          </MotionFrame>
        </div>
      </section>
      <section className="home__music" aria-label="Featured releases and video">
        <FeaturedReleases />
        <FeaturedVideo />
      </section>
    </main>
  );
}
