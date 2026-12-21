import Link from "next/link";
import { notFound } from "next/navigation";
import { getShopProduct } from "@/backend/services/catalog";
import { ShopProductGallery } from "@/app/(pages)/shop/components/product-gallery";
import { ShopProductPurchase } from "@/app/(pages)/shop/components/product-purchase";
import styles from "@/app/(pages)/shop/styles/shop.module.css";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getShopProduct(slug);
  if (!product) notFound();
  return (
    <section className={styles.productPage}>
      <Link className={styles.backLink} href="/shop">← Back to the collection</Link>
      <div className={styles.productLayout}>
        <ShopProductGallery images={product.images} />
        <ShopProductPurchase product={product} />
      </div>
    </section>
  );
}
