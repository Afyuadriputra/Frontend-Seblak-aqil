import type { Product } from "../../../types/product";

export function isProdukTersedia(product: Product) {
  return product.status_tersedia !== false && product.stok > 0;
}