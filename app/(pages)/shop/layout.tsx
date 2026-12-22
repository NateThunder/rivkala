import type { Metadata } from "next";
import SiteNav from "@/app/global/components/site-nav";
import { getShopCatalog } from "@/backend/services/catalog";
import { ShopCartDrawer } from "@/app/(pages)/shop/components/cart-drawer";
import { ShopStoreProvider } from "@/app/(pages)/shop/components/store-provider";
import styles from "@/app/(pages)/shop/styles/shop.module.css";

export const metadata: Metadata = {
  title: "Shop | Rivkala",
  description: "Rivkala merchandise, music and digital editions.",
};

export const dynamic = "force-dynamic";

export default async function ShopLayout({ children }: { children: React.ReactNode }) {
  const { products } = await getShopCatalog();
  return (
    <div className={styles.shopShell}>
      <header className={`site-masthead ${styles.shopHeader}`}><SiteNav /></header>
      <ShopStoreProvider>
        <main>{children}</main>
        <ShopCartDrawer products={products} />
      </ShopStoreProvider>
    </div>
  );
}
