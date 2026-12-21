import Image, { type StaticImageData } from "next/image";

export default function StageArt({ image }: { image: StaticImageData }) {
  return (
    <div className="home__theatre-art" aria-hidden="true">
      {["top", "middle", "bottom"].map((part) => (
        <div className={`home__theatre-part home__theatre-part--${part}`} key={part}>
          <Image src={image} alt="" sizes="100vw" />
        </div>
      ))}
    </div>
  );
}
