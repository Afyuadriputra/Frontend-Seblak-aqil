export const statusPembayaran = {
  belumDibayar: "belum_dibayar",
  menungguVerifikasi: "menunggu_verifikasi",
  diterima: "diterima",
  ditolak: "ditolak",
} as const;

export const statusPesanan = {
  menungguKonfirmasi: "menunggu_konfirmasi",
  diproses: "diproses",
  selesai: "selesai",
  dibatalkan: "dibatalkan",
} as const;

export const tipeMetodePembayaran = {
  qris: "qris",
  transferBank: "transfer_bank",
} as const;
