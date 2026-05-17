import { Link, useLocation } from "react-router-dom";
import { toast } from "sonner";

import { Icon } from "../components/ui/Icon";
import { routes } from "../constants/routes";
import { formatRupiah, resolveAssetUrl } from "../lib/utils";
import type { OrderSummary } from "../types/order";
import type { PaymentMethod } from "../types/payment";

const Success = () => {
  const { state } = useLocation();
  const storedOrder = localStorage.getItem("SEBLAK_LAST_ORDER");
  const storedPayment = localStorage.getItem("SEBLAK_LAST_PAYMENT_METHOD");
  const order = (state as OrderSummary | null) ?? (storedOrder ? (JSON.parse(storedOrder) as OrderSummary) : null);
  const payment = storedPayment ? (JSON.parse(storedPayment) as PaymentMethod) : null;
  const qrisUrl = resolveAssetUrl(payment?.gambar_qr);
  const orderCode = order?.kode_pesanan ?? "";

  async function copyOrderCode() {
    if (!orderCode) {
      toast.error("Kode pesanan belum tersedia");
      return;
    }

    try {
      await navigator.clipboard.writeText(orderCode);
      toast.success("Kode pesanan disalin");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = orderCode;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      toast.success("Kode pesanan disalin");
    }
  }

  return (
    <main className="sr-card flex w-full max-w-[480px] flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--sr-green-soft)] text-[#1a7425]">
          <Icon className="text-[32px]" filled name="check_circle" />
        </div>
        <h1 className="sr-display text-[18px] font-semibold">Pesanan Berhasil Dibuat!</h1>
        <p className="leading-6 text-[var(--sr-muted)]">Terima kasih telah memesan di Seblak Rika. Silakan selesaikan pembayaran Anda.</p>
      </div>

      <section className="flex flex-col gap-3 rounded-lg border border-[var(--sr-variant)] bg-[var(--sr-container-low)] p-4">
        <div className="flex items-center justify-between border-b border-[var(--sr-variant)] pb-3">
          <span className="text-xs font-medium uppercase tracking-wider text-[var(--sr-muted)]">Status Pembayaran</span>
          <span className="rounded-full bg-[var(--sr-variant)] px-3 py-1 text-sm font-bold text-[var(--sr-muted)]">{order?.status_pembayaran ?? "belum_dibayar"}</span>
        </div>
        <div>
          <p className="sr-caption mb-1">Total Final dari Sistem</p>
          <p className="sr-display text-2xl font-bold text-[var(--sr-primary)]">{formatRupiah(order?.total_harga ?? 0)}</p>
        </div>
        <div className="flex items-center justify-between rounded bg-[var(--sr-container-highest)] p-3">
          <div className="flex flex-col gap-1">
            <span className="sr-caption">Kode Pesanan</span>
            <span className="text-sm font-bold tracking-wide">{order?.kode_pesanan ?? "Belum ada kode pesanan"}</span>
          </div>
          <button aria-label="Salin Kode Pesanan" className="flex items-center gap-2 rounded p-1 text-[var(--sr-primary)] hover:bg-[var(--sr-primary-soft)]" onClick={copyOrderCode} type="button">
            <Icon className="text-[20px]" name="content_copy" />
            <span className="hidden text-sm font-bold sm:inline">Salin</span>
          </button>
        </div>
        <p className="rounded bg-[var(--sr-error)] px-3 py-1 text-center text-xs font-medium text-[var(--sr-primary-soft)]">Simpan kode pesanan ini untuk pelacakan.</p>
      </section>

      <section className="rounded-lg border border-[var(--sr-variant)] bg-[var(--sr-container-low)] p-4">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold">
          <Icon className="text-[20px] text-[var(--sr-primary)]" name="account_balance" />
          Instruksi Pembayaran
        </h2>
        <div className="space-y-3 leading-6 text-[var(--sr-muted)]">
          <p>Selesaikan pembayaran sesuai metode yang dipilih:</p>
          <div className="rounded border border-[var(--sr-variant)] bg-[var(--sr-container)] p-3">
            <p className="text-sm font-bold text-[#1c1c19]">{payment?.nama_metode ?? "Metode pembayaran belum tersedia"}</p>
            <p className="sr-caption">
              {payment?.tipe_metode === "transfer_bank"
                ? `${payment.nama_bank ?? "-"} - ${payment.nomor_rekening ?? "-"} a.n. ${payment.nama_pemilik_rekening ?? "-"}`
                : payment?.tipe_metode === "qris"
                  ? qrisUrl
                    ? "Scan QRIS berikut untuk menyelesaikan pembayaran."
                    : "QRIS belum tersedia. Hubungi admin toko."
                  : "Buka checkout ulang bila instruksi belum tampil."}
            </p>
            {payment?.tipe_metode === "qris" && qrisUrl ? (
              <div className="mt-3 flex justify-center rounded-lg bg-white p-3">
                <img
                  alt={`QRIS ${payment.nama_metode}`}
                  className="h-56 w-56 object-contain"
                  height={224}
                  src={qrisUrl}
                  width={224}
                />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-3">
        <Link className="flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--sr-primary)] text-sm font-bold text-white hover:bg-[var(--sr-primary-container)]" to={routes.uploadBukti}>
          <Icon className="text-[20px]" filled name="upload_file" />
          Upload Bukti Pembayaran
        </Link>
        <Link className="flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--sr-primary)] bg-[var(--sr-surface)] text-sm font-bold text-[var(--sr-primary)] hover:bg-[var(--sr-primary-soft)]" to={routes.lacakPesanan}>
          <Icon className="text-[20px]" name="local_shipping" />
          Lacak Pesanan
        </Link>
      </div>
    </main>
  );
};

export default Success;
