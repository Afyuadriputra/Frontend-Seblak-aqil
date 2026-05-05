import { useMutation, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import { Icon } from "../components/ui/Icon";
import { routes } from "../constants/routes";
import { useCartStore } from "../features/cart/store";
import { createOrder, getPaymentMethods } from "../features/checkout/api";
import { cn, formatRupiah } from "../lib/utils";

const Checkout = () => {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalItems = useCartStore((state) => state.totalItems());
  const totalPrice = useCartStore((state) => state.totalPrice());
  const [form, setForm] = useState({ alamat: "", catatan: "", nama_pelanggan: "", no_telepon: "" });
  const { data: paymentMethods = [] } = useQuery({ queryFn: getPaymentMethods, queryKey: ["payment-methods"] });
  const [selectedMethodId, setSelectedMethodId] = useState<number | null>(null);
  const selectedPaymentId = selectedMethodId ?? paymentMethods[0]?.id ?? 0;
  const selectedPaymentMethod = paymentMethods.find((method) => method.id === selectedPaymentId);
  const grandTotal = totalPrice;
  const createOrderMutation = useMutation({
    mutationFn: createOrder,
    onError: (error) => toast.error(error.message),
    onSuccess: (order) => {
      localStorage.setItem("SEBLAK_LAST_ORDER", JSON.stringify(order));
      localStorage.setItem("SEBLAK_LAST_CUSTOMER", JSON.stringify(form));
      if (selectedPaymentMethod) localStorage.setItem("SEBLAK_LAST_PAYMENT_METHOD", JSON.stringify(selectedPaymentMethod));
      clearCart();
      toast.success("Pesanan berhasil dibuat");
      navigate(routes.success, { state: order });
    },
  });

  const canSubmit = useMemo(
    () => Boolean(items.length && form.nama_pelanggan && form.no_telepon && form.alamat && selectedPaymentId),
    [form.alamat, form.nama_pelanggan, form.no_telepon, items.length, selectedPaymentId],
  );

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit() {
    if (!canSubmit) {
      toast.error("Lengkapi data checkout dan pilih metode pembayaran");
      return;
    }
    createOrderMutation.mutate({
      ...form,
      metode_pembayaran_id: selectedPaymentId,
      items: items.map((item) => ({ jumlah: item.quantity, produk_id: item.product.id })),
    });
  }

  return (
    <>
      <div className="mx-auto grid w-full max-w-7xl grid-cols-4 gap-3 pb-32 md:grid-cols-8 md:gap-3 md:pb-6">
        <div className="col-span-4 flex flex-col gap-6 md:col-span-5">
          <section className="sr-card flex flex-col gap-4 p-4 md:p-6">
            <h1 className="text-sm font-bold">Pesanan Anda</h1>
            {items.length ? (
              items.map((item) => (
                <div className="flex gap-3 border-b border-[var(--sr-variant)] pb-4 last:border-0 last:pb-0" key={item.product.id}>
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[var(--sr-container)] text-[var(--sr-outline)]">
                    <Icon name={item.product.nama_produk.toLowerCase().includes("teh") ? "local_drink" : "restaurant"} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex justify-between gap-3">
                      <div>
                        <h2 className="sr-display text-base font-semibold">{item.product.nama_produk}</h2>
                        <p className="mt-1 text-xs font-medium text-[var(--sr-muted)]">Level 3, catatan opsional</p>
                      </div>
                      <button className="rounded p-1 text-[var(--sr-error)] hover:bg-[var(--sr-primary-soft)]" onClick={() => removeItem(item.product.id)} type="button">
                        <Icon className="text-[20px]" name="delete" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="sr-display text-base font-bold text-[var(--sr-primary)]">{formatRupiah(item.product.harga)}</span>
                      <div className="flex h-8 items-center rounded-full border border-[var(--sr-variant)] bg-[var(--sr-container-low)]">
                        <button className="flex h-full w-8 items-center justify-center text-[var(--sr-muted)] hover:text-[#1c1c19]" onClick={() => setQuantity(item.product.id, item.quantity - 1)} type="button">
                          <Icon className="text-[18px]" name="remove" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{item.quantity}</span>
                        <button className="flex h-full w-8 items-center justify-center text-[var(--sr-green)] hover:text-[var(--sr-green-soft)]" onClick={() => setQuantity(item.product.id, item.quantity + 1)} type="button">
                          <Icon className="text-[18px]" name="add" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-lg bg-[var(--sr-container-low)] p-4 text-sm font-medium text-[var(--sr-muted)]">
                Keranjang kosong. <Link className="font-bold text-[var(--sr-primary)]" to={routes.home}>Pilih menu dulu.</Link>
              </div>
            )}
          </section>

          <section className="sr-card flex flex-col gap-4 p-4 md:p-6">
            <div className="flex items-center gap-2">
              <Icon className="text-[var(--sr-primary)]" filled name="location_on" />
              <h2 className="text-sm font-bold">Informasi Pengiriman (Guest)</h2>
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <label className="grid gap-1">
                <span className="sr-caption">Nama Lengkap</span>
                <input className="sr-input" onChange={(event) => updateField("nama_pelanggan", event.target.value)} placeholder="Nama pelanggan" type="text" value={form.nama_pelanggan} />
              </label>
              <label className="grid gap-1">
                <span className="sr-caption">Nomor WhatsApp</span>
                <input className="sr-input" onChange={(event) => updateField("no_telepon", event.target.value)} placeholder="Cth: 08123456789" type="tel" value={form.no_telepon} />
              </label>
              <label className="grid gap-1 md:col-span-2">
                <span className="sr-caption">Alamat Lengkap</span>
                <textarea className="sr-input min-h-24 resize-none" onChange={(event) => updateField("alamat", event.target.value)} placeholder="Nama jalan, nomor rumah, RT/RW, patokan..." rows={3} value={form.alamat} />
              </label>
              <label className="grid gap-1 md:col-span-2">
                <span className="sr-caption">Catatan Tambahan (Opsional)</span>
                <input className="sr-input" onChange={(event) => updateField("catatan", event.target.value)} placeholder="Cth: Sambalnya dipisah ya mang" type="text" value={form.catatan} />
              </label>
            </div>
          </section>
        </div>

        <div className="col-span-4 flex flex-col gap-6 md:col-span-3">
          <section className="sr-card flex flex-col gap-4 p-4">
            <h2 className="text-sm font-bold">Metode Pembayaran</h2>
            {paymentMethods.length ? paymentMethods.map((method, index) => {
              const active = selectedPaymentId === method.id || (!selectedMethodId && index === 0);
              return (
              <label className={cn("flex cursor-pointer items-center justify-between rounded-lg border p-3 transition-colors", active ? "border-[var(--sr-primary)] bg-[var(--sr-primary-container)]/10" : "border-[var(--sr-variant)] hover:bg-[var(--sr-container-low)]")} key={method.id}>
                <span className="flex items-center gap-3">
                  <Icon className={active ? "text-[var(--sr-primary)]" : "text-[var(--sr-muted)]"} filled={active} name={method.tipe_metode === "qris" ? "qr_code_2" : "account_balance"} />
                  <span className="font-medium">{method.nama_metode}</span>
                </span>
                <input checked={active} className="accent-[var(--sr-primary)]" name="payment" onChange={() => setSelectedMethodId(method.id)} type="radio" />
              </label>
              );
            }) : (
              <div className="rounded-lg bg-[var(--sr-container-low)] p-3 text-sm font-medium text-[var(--sr-muted)]">Metode pembayaran aktif belum tersedia.</div>
            )}
          </section>

          <section className="sr-card sticky top-20 flex flex-col gap-4 p-4">
            <h2 className="text-sm font-bold">Ringkasan Pembayaran</h2>
            <div className="flex flex-col gap-3 border-b border-[var(--sr-variant)] pb-4 text-xs text-[var(--sr-muted)]">
              <div className="flex justify-between">
                <span>Subtotal ({totalItems} Barang)</span>
                <span>{formatRupiah(totalPrice)}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold">Total</span>
              <span className="sr-display text-2xl font-bold text-[var(--sr-primary)]">{formatRupiah(grandTotal)}</span>
            </div>
            <button className="sr-button-primary hidden w-full items-center justify-center disabled:cursor-not-allowed disabled:bg-[var(--sr-variant)] md:flex" disabled={!canSubmit || createOrderMutation.isPending} onClick={handleSubmit} type="button">
              {createOrderMutation.isPending ? "Memproses..." : "Pesan Sekarang"}
            </button>
          </section>
        </div>
      </div>

      <div className="fixed bottom-20 left-0 z-40 w-full border-t border-[var(--sr-variant)] bg-white p-4 shadow-[0_-8px_10px_0_rgba(0,0,0,0.04)] md:hidden">
        <div className="mb-3 flex items-center justify-between">
          <span className="sr-caption">Total Pembayaran</span>
          <span className="sr-display text-[18px] font-bold text-[var(--sr-primary)]">{formatRupiah(grandTotal)}</span>
        </div>
        <button className="sr-button-primary w-full disabled:cursor-not-allowed disabled:bg-[var(--sr-variant)]" disabled={!canSubmit || createOrderMutation.isPending} onClick={handleSubmit} type="button">
          {createOrderMutation.isPending ? "Memproses..." : "Pesan Sekarang"}
        </button>
      </div>
    </>
  );
};

export default Checkout;
