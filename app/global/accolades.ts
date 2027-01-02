import zebraTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image5.webp";
import denimTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image6.webp";
import youthTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image7.webp";
import leopardTexture from "@/app/(pages)/(home)/assets/images/individual-assets/image8.webp";
import promsLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image9.webp";
import isclLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image10.webp";
import youthLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image11.webp";
import northernLiveLogo from "@/app/(pages)/(home)/assets/images/individual-assets/image12.webp";

export const accolades = {
  northern: {
    texture: zebraTexture,
    logo: northernLiveLogo,
    alt: "Northern Live",
  },
  youth: {
    texture: youthTexture,
    logo: youthLogo,
    alt: "Youth Music Awards 2025",
  },
  iscl: {
    texture: denimTexture,
    logo: isclLogo,
    alt: "International Songwriting Competition 2025 finalist",
  },
  proms: {
    texture: leopardTexture,
    logo: promsLogo,
    alt: "BBC Proms",
  },
};
