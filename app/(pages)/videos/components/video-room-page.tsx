import Image from "next/image";
import SiteNav from "@/app/global/components/site-nav";
import type { GalleryItem } from "@/backend/config/gallery";
import curtain from "../assets/images/gallery/gallery-curtain.webp";
import curtainSmall from "../assets/images/gallery/gallery-curtain-small.webp";
import curtainLarge from "../assets/images/gallery/gallery-curtain-4k.webp";
import title from "../assets/images/gallery/gallery-title.webp";
import titleSmall from "../assets/images/gallery/gallery-title-small.webp";
import titleLarge from "../assets/images/gallery/gallery-title-4k.webp";
import styles from "../styles/gallery.module.css";
import GalleryCollage from "./gallery-collage";

export default function VideoRoomPage({ items }: { items: GalleryItem[] }) {
  return (
    <main className={styles.gallery}>
      <header className="site-masthead">
        <SiteNav />
      </header>
      <div className={styles.proscenium}>
        <div className={styles.stage} aria-hidden="true">
          {["left", "right"].map((side) => (
            <picture key={side}>
              <source
                srcSet={`${curtainSmall.src} 448w, ${curtain.src} 1024w, ${curtainLarge.src} 2560w`}
                sizes="(min-width: 1600px) 448px, 28vw"
              />
              <Image src={curtain} alt="" unoptimized loading="eager" />
            </picture>
          ))}
        </div>
        <h1 className={styles.title}>
          <picture>
            <source
              srcSet={`${titleSmall.src} 640w, ${title.src} ${title.width}w, ${titleLarge.src} 3840w`}
              sizes="(min-width: 1455px) 640px, 44vw"
            />
            <Image src={title} alt="The Gallery" unoptimized loading="eager" />
          </picture>
        </h1>
      </div>
      <GalleryCollage items={items} />
    </main>
  );
}
