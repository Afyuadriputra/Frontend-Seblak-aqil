import type { tipeMetodePembayaran } from "../constants/status";

export type PaymentMethodType = (typeof tipeMetodePembayaran)[keyof typeof tipeMetodePembayaran];

export type PaymentMethod = {
  id: number;
  nama_metode: string;
  tipe_metode: PaymentMethodType;
  nama_bank?: string | null;
  nomor_rekening?: string | null;
  nama_pemilik_rekening?: string | null;
  gambar_qr?: string | null;
  status_aktif: boolean;
};
