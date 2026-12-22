import Image from "next/image";
import Link from "next/link";
import collage from "@/app/global/assets/images/untitled-artwork-7-photoroom.webp";
import matchbook from "@/app/(pages)/(home)/assets/images/decor/crushed-velvet-matchbook.webp";
import lamp from "@/app/global/assets/images/untitled-artwork-4.webp";
import { getShopCatalog } from "@/backend/services/catalog";
import { ShopProductCard } from "@/app/(pages)/shop/components/product-card";
import styles from "@/app/(pages)/shop/styles/shop.module.css";

export const dynamic = "force-dynamic";

const previews = [
  { name: "Eyes & Lips", image: collage },
  { name: "Crushed Velvet", image: matchbook },
  { name: "Fringe Lamp", image: lamp },
];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const selected = typeof category === "string" ? category : "";
  const { categories, products } = await getShopCatalog();
  const visible = selected
    ? products.filter((product) => categories.find((item) => item.slug === selected)?.id === product.categoryId)
    : products;

  return (
    <section className={styles.collection} id="collection">
      <h1 className={styles.collectionHeader} aria-label="The collection" />
      <div className={styles.paper}>
        {products.length > 0 && (categories.length > 1 || selected) ? (
          <nav className={styles.filters} aria-label="Product categories">
            <Link className={!selected ? styles.filterActive : ""} href="/shop#collection">Everything</Link>
            {categories.map((item) => (
              <Link
                className={selected === item.slug ? styles.filterActive : ""}
                href={`/shop?category=${item.slug}#collection`}
                key={item.id}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        ) : null}
        {!products.length ? (
          <div className={`${styles.productGrid} ${styles.previews}`} role="group" aria-label="Sample products">
            {previews.map(({ name, image }, index) => (
              <article key={name} className={styles.productCard} style={{ "--card-index": index } as React.CSSProperties}>
                <div className={styles.productImage}>
                  <Image src={image} alt="" fill unoptimized />
                </div>
                <div className={styles.productMeta}>
                  <h2>{name}</h2>
                  <div className={styles.productBuyRow}>
                    <strong>Preview only</strong>
                    <button className={styles.inkButton} type="button" disabled>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : visible.length ? (
          <div className={styles.productGrid}>
            {visible.map((product, index) => <ShopProductCard index={index} key={product.id} product={product} />)}
          </div>
        ) : (
          <div className={styles.emptyCollection}>
            <h2>The collection is getting dressed.</h2>
            <p>New pieces will appear here soon.</p>
          </div>
        )}
      </div>
    </section>
  );
}
