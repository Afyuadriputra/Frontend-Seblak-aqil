import type { statusPembayaran, statusPesanan } from "../constants/status";

export type PaymentStatus = (typeof statusPembayaran)[keyof typeof statusPembayaran];
export type OrderStatus = (typeof statusPesanan)[keyof typeof statusPesanan];

export type OrderItem = {
  produk_id?: number;
  nama_produk: string;
  harga_produk: string;
  jumlah: number;
  subtotal: string;
};

export type Order = {
  id: number;
  kode_pesanan: string;
  tanggal_pesanan?: string;
  nama_pelanggan: string;
  no_telepon_pelanggan: string;
  alamat_pelanggan: string;
  catatan?: string | null;
  total_harga: string;
  status_pembayaran: PaymentStatus;
  status_pesanan: OrderStatus;
  metode_pembayaran_id?: number;
  nama_metode_pembayaran?: string;
  detail_pesanan?: OrderItem[];
};

export type OrderSummary = {
  id: number;
  kode_pesanan: string;
  total_harga: string;
  status_pembayaran: PaymentStatus;
  status_pesanan: OrderStatus;
};

export type TrackedOrder = {
  kode_pesanan: string;
  nama_pelanggan: string;
  metode_pembayaran: string;
  status_pembayaran: PaymentStatus;
  status_pesanan: OrderStatus;
  total_harga: string;
  bukti_pembayaran_tersedia: boolean;
  timeline: OrderTimelineItem[];
};

export type OrderTimelineItem = {
  id: number;
  pesanan_id: number;
  tipe_event: "pesanan" | "pembayaran" | string;
  status: string;
  judul: string;
  deskripsi: string;
  waktu: string;
  actor_type: "system" | "admin" | string;
};

export type CreateOrderPayload = {
  nama_pelanggan: string;
  no_telepon: string;
  alamat: string;
  metode_pembayaran_id: number;
  catatan: string | null;
  items: Array<{
    produk_id: number;
    jumlah: number;
  }>;
};

export type TrackOrderPayload = {
  kode_pesanan: string;
  no_telepon: string;
};

export type UploadPaymentProofResponse = {
  message: string;
  kode_pesanan: string;
  status_pembayaran: PaymentStatus;
};
