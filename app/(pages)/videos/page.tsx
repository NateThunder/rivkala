import type { Metadata } from "next";
import { galleryDefaults } from "@/backend/config/gallery";
import VideoRoomPage from "./components/video-room-page";

export const metadata: Metadata = {
  title: "The Gallery | Rivkala",
  description: "Explore Rivkala’s portraits, live performances, music videos and interviews.",
};

export const dynamic = "force-dynamic";

export default function VideosPage() {
  return <VideoRoomPage items={galleryDefaults} />;
}
