import { apiClient } from "../../lib/apiClient";
import type { Category, Product } from "../../types/product";

export function getCategories() {
  return apiClient<Category[]>("/kategori");
}

export function getProducts() {
  return apiClient<Product[]>("/produk");
}

export function getProduct(id: string) {
  return apiClient<Product>(`/produk/${id}`);
}
