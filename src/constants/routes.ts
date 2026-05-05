export const routes = {
  home: "/",
  productDetail: "/produk/:id",
  checkout: "/checkout",
  success: "/pesanan/success",
  uploadBukti: "/upload-bukti",
  lacakPesanan: "/lacak-pesanan",
} as const;

export function productDetailPath(id: number | string) {
  return `/produk/${id}`;
}
