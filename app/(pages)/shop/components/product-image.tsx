import Image from "next/image";
import type { ShopProductImage } from "@/backend/types/shop";
import styles from "@/app/(pages)/shop/styles/shop.module.css";

export function ShopProductImageView({
  image,
  sizes,
  priority = false,
}: {
  image?: ShopProductImage;
  sizes: string;
  priority?: boolean;
}) {
  if (!image) return <span className={styles.imagePlaceholder}>Awaiting artwork</span>;
  return (
    <Image
      alt={image.alt}
      fill
      priority={priority}
      sizes={sizes}
      src={image.url}
      unoptimized
    />
  );
}
