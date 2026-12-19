import Image from "next/image";
import "./home.css";
import portrait from "../public/Bex photos/hero-portrait.webp";
import headline from "../public/collage/home-headline.webp";
import zebraTexture from "../public/New Assets/individual-assets/image5.jpeg";
import denimTexture from "../public/New Assets/individual-assets/image6.png";
import youthTexture from "../public/New Assets/individual-assets/image7.png";
import leopardTexture from "../public/New Assets/individual-assets/image8.png";
import promsLogo from "../public/New Assets/individual-assets/image9.png";
import isclLogo from "../public/New Assets/individual-assets/image10.png";
import youthLogo from "../public/New Assets/individual-assets/image11.png";
import northernLiveLogo from "../public/New Assets/individual-assets/image12.png";
import theatreFrame from "../public/Backgrounds/background-frame-4k.webp";
import FeaturedReleases from "./featured-releases";
import FeaturedVideo from "./featured-video";
import HomeAccolades from "./home-accolades";
import SiteNav from "./site-nav";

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

export default function HomeView() {
  return (
    <main className="home">
      <section className="home__hero" aria-labelledby="home-title">
        <header className="home__masthead">
          <SiteNav />
        </header>

        <div className="home__hero-copy">
          <h1 id="home-title" className="home__headline">
            <Image
              src={headline}
              alt="Showgirl, Singer and Storyteller…"
              sizes="(min-width: 70rem) min(33.6vw, 34.4rem), (min-width: 48rem) min(38.4vw, 27.2rem), min(73.6vw, 20rem)"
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
            sizes="(min-width: 70rem) clamp(33.6rem, 42.24vw, 50.7rem), (min-width: 48rem) min(54vw, 33.6rem), min(91.2vw, 28.8rem)"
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

      <div className="home__paper">
        <div className="home__music">
          <div className="home__theatre-frame" aria-hidden="true">
            {["top", "middle", "bottom"].map((part) => (
              <div className={`home__theatre-part home__theatre-part--${part}`} key={part}>
                <Image src={theatreFrame} alt="" sizes="100vw" />
              </div>
            ))}
          </div>
          <FeaturedReleases enableCollageParallax />
        </div>
        <FeaturedVideo />
      </div>
    </main>
  );
}
