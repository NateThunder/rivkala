import type { Metadata } from "next";
import { Bodoni_Moda, Courier_Prime } from "next/font/google";
import { getPublicVideos } from "@/backend/services/content";
import VideoRoomPage from "@/app/(pages)/videos/components/video-room-page";

const bodoniModa = Bodoni_Moda({
  variable: "--font-tv-serif",
  subsets: ["latin"],
  weight: "variable",
});

const courierPrime = Courier_Prime({
  variable: "--font-tv-typewriter",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "TV Room | Rivkala",
  description: "Watch Rivkala's official video transmissions from the TV Room.",
};

export const dynamic = "force-dynamic";

export default async function VideosPage() {
  const videos = await getPublicVideos();

  return (
    <VideoRoomPage
      className={`${bodoniModa.variable} ${courierPrime.variable}`}
      videos={videos}
    />
  );
}
