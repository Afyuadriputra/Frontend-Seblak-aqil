import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Icon } from "../components/ui/Icon";
import { trackOrder } from "../features/order/api";
import { formatRupiah, formatTanggal } from "../lib/utils";

const LacakPesanan = () => {
  const [kodePesanan, setKodePesanan] = useState("");
  const [noTelepon, setNoTelepon] = useState("");
  const trackMutation = useMutation({
    mutationFn: () => trackOrder(kodePesanan, noTelepon),
    onError: (error) => toast.error(error.message),
  });
  const order = trackMutation.data;
  const timeline = order?.timeline ? [...order.timeline].reverse() : [];

  return (
    <div className="mx-auto max-w-4xl pb-6 pt-4">
      <section className="relative mb-6 flex h-32 items-end overflow-hidden rounded-lg border border-[var(--sr-variant)] bg-[var(--sr-container)] p-4 md:h-48">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(175,16,26,0.16),transparent_60%),linear-gradient(135deg,#f0ede8,#fcf9f4)] opacity-90" />
        <div className="relative z-10 flex w-full items-end justify-between">
          <div>
            <h1 className="sr-display mb-1 text-2xl font-bold leading-8">Lacak Pesanan</h1>
            <p className="text-[var(--sr-muted)]">Follow the journey of your spice craving.</p>
          </div>
          <Icon className="text-4xl text-[var(--sr-primary)] opacity-80" filled name="local_shipping" />
        </div>
      </section>

      <section className="sr-card mb-6 p-4 shadow-sm md:p-6">
        <form className="flex flex-col items-end gap-3 md:flex-row">
          <label className="w-full md:flex-1">
            <span className="mb-1 block text-sm font-bold">Order Code</span>
            <span className="relative block">
              <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sr-outline)]" name="receipt_long" />
              <input className="sr-input pl-10" onChange={(event) => setKodePesanan(event.target.value)} placeholder="Masukkan kode pesanan" type="text" value={kodePesanan} />
            </span>
          </label>
          <label className="w-full md:flex-1">
            <span className="mb-1 block text-sm font-bold">Phone Number</span>
            <span className="relative block">
              <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sr-outline)]" name="phone" />
              <input className="sr-input pl-10" onChange={(event) => setNoTelepon(event.target.value)} placeholder="0812-XXXX-XXXX" type="tel" value={noTelepon} />
            </span>
          </label>
          <button className="sr-button-primary flex w-full items-center justify-center gap-2 px-6 disabled:cursor-not-allowed disabled:bg-[var(--sr-variant)] md:w-auto" disabled={!kodePesanan || !noTelepon || trackMutation.isPending} onClick={() => trackMutation.mutate()} type="button">
            <Icon className="text-[20px]" name="search" />
            {trackMutation.isPending ? "Melacak..." : "Lacak"}
          </button>
        </form>
      </section>

      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <section className="sr-card flex flex-col gap-3 p-4">
          <div className="mb-1 flex items-center gap-2">
            <Icon className="text-[var(--sr-outline)]" name="info" />
            <h2 className="sr-display text-[18px] font-semibold">Order Details</h2>
          </div>
          {[
            ["Customer", order?.nama_pelanggan ?? "-"],
            ["Method", order?.metode_pembayaran ?? "-"],
            ["Total Price", order ? formatRupiah(order.total_harga) : "-"],
          ].map(([label, value], index) => (
            <div className="flex items-center justify-between border-b border-[var(--sr-container-high)] py-1 last:border-0" key={label}>
              <span className="text-[var(--sr-muted)]">{label}</span>
              <span className={index === 2 ? "sr-display text-[20px] font-bold text-[var(--sr-primary)]" : "text-sm font-bold"}>{value}</span>
            </div>
          ))}
        </section>

        <section className="sr-card flex flex-col justify-between gap-3 p-4">
          <div>
            <h2 className="sr-display mb-3 text-[18px] font-semibold">Current Status</h2>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between rounded-lg bg-[var(--sr-container)] px-3 py-2">
                <span className="flex items-center gap-2 text-[var(--sr-muted)]">
                  <Icon className="text-[18px]" name="local_fire_department" />
                  Kitchen
                </span>
                <span className="flex items-center gap-1 rounded-full bg-[var(--sr-yellow-soft)] px-2 py-1 text-xs font-medium text-[#261a00]">
                  <Icon className="text-[14px]" name="pending" />
                  {order?.status_pesanan ?? "Belum dilacak"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[var(--sr-container)] px-3 py-2">
                <span className="flex items-center gap-2 text-[var(--sr-muted)]">
                  <Icon className="text-[18px]" name="payments" />
                  Payment
                </span>
                <span className="flex items-center gap-1 rounded-full bg-[var(--sr-green)] px-2 py-1 text-xs font-medium text-white">
                  <Icon className="text-[14px]" name="check_circle" />
                  {order?.status_pembayaran ?? "Belum dilacak"}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 border-t border-[var(--sr-container-high)] pt-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-[var(--sr-container-high)] text-[var(--sr-outline)]">
              <Icon name="image" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">{order?.bukti_pembayaran_tersedia ? "Bukti Pembayaran Terunggah" : "Bukti Pembayaran Belum Ada"}</p>
              <p className="sr-caption">{order?.kode_pesanan ?? "Lacak pesanan dulu"}</p>
            </div>
          </div>
        </section>
      </div>

      <section className="sr-card p-4 md:p-6">
        <h2 className="sr-display mb-4 text-[18px] font-semibold">Perkembangan Pesanan</h2>
        <div className="relative space-y-4 border-l-2 border-[var(--sr-container-high)] pl-6">
          {timeline.length === 0 ? (
            <div className="relative">
              <div className="absolute -left-[35px] top-1 h-4 w-4 rounded-full border border-[var(--sr-outline)] bg-[var(--sr-container-highest)] ring-4 ring-white" />
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold">Belum ada data timeline</span>
              </div>
              <p className="leading-6 text-[var(--sr-muted)]">Masukkan kode pesanan dan nomor telepon untuk melihat perkembangan pesanan.</p>
            </div>
          ) : null}
          {timeline.map((item, index) => {
            const state = index === 0 ? "current" : "done";
            return (
              <div className={state === "done" ? "relative opacity-70" : "relative"} key={item.id}>
                <div className={state === "current" ? "absolute -left-[35px] top-1 h-4 w-4 rounded-full border border-white bg-[var(--sr-primary)] ring-4 ring-[var(--sr-primary-soft)]" : "absolute -left-[35px] top-1 h-4 w-4 rounded-full border border-white bg-[var(--sr-green)] ring-4 ring-white"} />
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className={state === "done" ? "text-sm font-bold line-through" : "text-sm font-bold"}>{item.judul}</span>
                  <span className="rounded bg-[var(--sr-container)] px-2 text-xs text-[var(--sr-muted)]">{formatTanggal(item.waktu)}</span>
                </div>
                <p className="leading-6 text-[var(--sr-muted)]">{item.deskripsi}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default LacakPesanan;
