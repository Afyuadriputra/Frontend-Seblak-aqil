import { apiClient } from "../../lib/apiClient";
import type { Category, Product } from "../../types/product";

export function getCategories() {
  return apiClient<Category[]>("/kategori");
}

export function getProducts(params: unknown = {}) {
  const queryParams = isProductQuery(params) ? params : {};
  const search = new URLSearchParams();
  if (queryParams.page !== undefined) {
    search.set("page", String(Math.max(queryParams.page, 1)));
  }
  if (queryParams.limit !== undefined) {
    search.set("limit", String(Math.min(Math.max(queryParams.limit, 1), 100)));
  }

  return apiClient<Product[]>(search.size > 0 ? `/produk?${search.toString()}` : "/produk");
}

export function getProduct(id: string) {
  return apiClient<Product>(`/produk/${id}`);
}

function isProductQuery(value: unknown): value is { page?: number; limit?: number } {
  return Boolean(
    value &&
      typeof value === "object" &&
      ("page" in value || "limit" in value),
  );
}
