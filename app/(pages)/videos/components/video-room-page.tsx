import GalleryCollage from "./gallery-collage";
import SiteNav from "@/app/global/components/site-nav";
import type { VideoItem } from "@/backend/types/admin";
import styles from "@/app/(pages)/videos/styles/video-room.module.css";

type VideoRoomPageProps = {
  className?: string;
  videos: VideoItem[];
};

export default function VideoRoomPage({ className = "", videos }: VideoRoomPageProps) {

  return (
    <main className={`${styles.page} ${className}`}>
      <header className={`site-masthead ${styles.siteHeader}`}>
        <SiteNav />
      </header>

      <GalleryCollage videos={videos} />
    </main>
  );
}
