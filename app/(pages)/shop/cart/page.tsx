import { getShopCatalog } from "@/backend/services/catalog";
import { ShopCartClient } from "@/app/(pages)/shop/components/cart-client";

export const dynamic = "force-dynamic";

export default async function CartPage() {
  const { products } = await getShopCatalog();
  return <ShopCartClient products={products} />;
}
