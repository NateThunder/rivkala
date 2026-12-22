"use client";

import Link from "next/link";
import { useState } from "react";
import { formatGBP } from "@/backend/services/money";
import type { ShopProduct } from "@/backend/types/shop";
import { ShopProductImageView } from "@/app/(pages)/shop/components/product-image";
import { useShopStore } from "@/app/(pages)/shop/components/store-provider";
import styles from "@/app/(pages)/shop/styles/shop.module.css";

export function ShopProductCard({ product, index }: { product: ShopProduct; index: number }) {
  const { add } = useShopStore();
  const [added, setAdded] = useState(false);
  const available = product.variants.filter((variant) => variant.active && variant.stock !== 0);
  const quickVariant = available.length === 1 ? available[0] : null;
  const lowest = available.length ? Math.min(...available.map((variant) => variant.priceGBP)) : null;

  function quickAdd() {
    if (!quickVariant) return;
    add(quickVariant.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1100);
  }

  return (
    <article className={styles.productCard} style={{ "--card-index": index } as React.CSSProperties}>
      <Link aria-label={product.name} className={styles.productImage} href={`/shop/products/${product.slug}`}>
        <ShopProductImageView
          image={product.images[0]}
          sizes="(max-width: 640px) 80vw, (max-width: 900px) 40vw, 26vw"
          priority={index === 0}
        />
      </Link>
      <div className={styles.productMeta}>
        <h2><Link href={`/shop/products/${product.slug}`}>{product.name}</Link></h2>
        <div className={styles.productBuyRow}>
          <strong>{lowest === null ? "Unavailable" : `${available.length > 1 ? "From " : ""}${formatGBP(lowest)}`}</strong>
          {!available.length ? null : quickVariant ? (
            <button className={styles.inkButton} type="button" onClick={quickAdd}>
              {added ? "Added!" : "Add to cart"}
            </button>
          ) : (
            <Link className={styles.inkButton} href={`/shop/products/${product.slug}`}>
              Choose option
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
