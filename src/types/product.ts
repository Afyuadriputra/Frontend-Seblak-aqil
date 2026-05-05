export type Product = {
  id: number;
  kategori_id: number;
  nama_kategori?: string;
  nama_produk: string;
  deskripsi?: string | null;
  harga: string;
  stok: number;
  gambar?: string | null;
  status_tersedia: boolean;
};

export type Category = {
  id: number;
  nama_kategori: string;
  deskripsi?: string | null;
};
