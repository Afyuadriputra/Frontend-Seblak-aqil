import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Icon } from "../components/ui/Icon";
import { uploadPaymentProof } from "../features/order/api";

const UploadBukti = () => {
  const storedOrder = localStorage.getItem("SEBLAK_LAST_ORDER");
  const storedCustomer = localStorage.getItem("SEBLAK_LAST_CUSTOMER");
  const parsedOrder = storedOrder ? (JSON.parse(storedOrder) as { kode_pesanan?: string }) : null;
  const parsedCustomer = storedCustomer ? (JSON.parse(storedCustomer) as { no_telepon?: string }) : null;
  const [kodePesanan, setKodePesanan] = useState(parsedOrder?.kode_pesanan ?? "");
  const [noTelepon, setNoTelepon] = useState(parsedCustomer?.no_telepon ?? "");
  const [file, setFile] = useState<File | null>(null);
  const uploadMutation = useMutation({
    mutationFn: () => uploadPaymentProof(kodePesanan, noTelepon, file as File),
    onError: (error) => toast.error(error.message),
    onSuccess: (response) => toast.success(response.message),
  });

  return (
    <div className="mx-auto flex w-full max-w-[800px] flex-col gap-6 pb-32 md:py-6">
      <section className="flex flex-col gap-1">
        <h1 className="sr-display hidden text-2xl font-bold leading-8 md:block">Konfirmasi Pembayaran</h1>
        <p className="leading-6 text-[var(--sr-muted)]">Silakan unggah foto bukti transfer Anda agar pesanan dapat segera kami proses.</p>
      </section>

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-6">
        <form className="sr-card flex flex-col gap-4 p-4 shadow-sm">
          <label className="grid gap-2">
            <span className="text-sm font-bold">Kode Pesanan</span>
            <input className="sr-input bg-[var(--sr-container)]" onChange={(event) => setKodePesanan(event.target.value)} placeholder="Masukkan kode pesanan" type="text" value={kodePesanan} />
            <span className="sr-caption">Terisi otomatis bila ada pesanan terakhir.</span>
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-bold">Nomor WhatsApp</span>
            <input className="sr-input" onChange={(event) => setNoTelepon(event.target.value)} placeholder="Contoh: 0812xxxx" type="tel" value={noTelepon} />
          </label>
        </form>

        <div className="flex flex-col gap-4">
          <label className="flex min-h-[200px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-[var(--sr-border)] bg-[var(--sr-container-low)] p-6 text-center transition-colors hover:bg-[var(--sr-container)]">
            <Icon className="mb-1 text-[48px] text-[var(--sr-primary)]" name="upload_file" />
            <span className="text-sm font-bold">Tarik & Lepas Foto di sini</span>
            <span className="sr-caption">atau klik untuk memilih file (JPG, PNG, WebP)</span>
            <span className="mt-1 rounded-full border border-[var(--sr-variant)] bg-[var(--sr-container-highest)] px-4 py-2 text-sm font-bold">Pilih File</span>
            <input className="sr-only" onChange={(event) => setFile(event.target.files?.[0] ?? null)} type="file" />
          </label>

          <div className={file ? "sr-card flex items-center gap-3 p-3 shadow-sm" : "sr-card hidden items-center gap-3 p-3 shadow-sm"}>
            <div className="h-16 w-16 flex-shrink-0 rounded-lg border border-[var(--sr-variant)] bg-[var(--sr-container)]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{file?.name}</p>
              <p className="sr-caption">{file ? `${(file.size / 1024 / 1024).toFixed(2)} MB` : null}</p>
            </div>
            <button className="p-2 text-[var(--sr-muted)] hover:text-[var(--sr-error)]" type="button">
              <Icon className="text-[20px]" name="delete" />
            </button>
          </div>
        </div>
      </div>

      <button className="mx-auto flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--sr-primary)] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[var(--sr-primary-container)] disabled:cursor-not-allowed disabled:bg-[var(--sr-variant)] md:ml-0 md:w-auto md:min-w-[240px]" disabled={!kodePesanan || !noTelepon || !file || uploadMutation.isPending} onClick={() => uploadMutation.mutate()} type="button">
        <Icon className="text-[20px]" filled name="send" />
        {uploadMutation.isPending ? "Mengirim..." : "Kirim Bukti Pembayaran"}
      </button>

      <section className="border-t border-[var(--sr-variant)] pt-6">
        <h2 className="sr-display mb-3 text-[18px] font-semibold">Status Unggahan Terakhir</h2>
        <div className="sr-card flex flex-col justify-between gap-4 p-4 shadow-sm md:flex-row md:items-center">
          <div className="flex items-start gap-3 md:items-center">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[var(--sr-yellow-soft)]/20 text-[var(--sr-yellow)]">
              <Icon filled name="hourglass_empty" />
            </div>
            <div>
              <p className="text-sm font-bold">{uploadMutation.data?.kode_pesanan ?? (kodePesanan || "-")}</p>
              <p className="sr-caption">{uploadMutation.data ? "Baru saja diunggah" : "Belum ada upload pada sesi ini"}</p>
            </div>
          </div>
          <div className="inline-flex items-center gap-1 self-start rounded-full border border-[var(--sr-yellow-soft)] bg-[var(--sr-yellow-soft)] px-3 py-2 text-[#5c4300] md:self-auto">
            <Icon className="text-[16px]" name="pending" />
            <span className="text-xs font-medium">{uploadMutation.data?.status_pembayaran ?? "Menunggu Upload"}</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UploadBukti;
