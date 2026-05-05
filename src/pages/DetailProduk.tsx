import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

import { Icon } from "../components/ui/Icon";
import { routes } from "../constants/routes";
import { useCartStore } from "../features/cart/store";
import { getProduct } from "../features/menu/api";
import { cn, formatRupiah, resolveAssetUrl } from "../lib/utils";

const levels = ["Level 1 (Original)", "Level 2 (Sedang)", "Level 3 (Pedas)", "Level 4 (Mampus)"];

const DetailProduk = () => {
  const navigate = useNavigate();
  const { id = "1" } = useParams();
  const addItem = useCartStore((state) => state.addItem);
  const { data: product, isError, isLoading } = useQuery({ queryFn: () => getProduct(id), queryKey: ["product", id] });
  const image = resolveAssetUrl(product?.gambar);

  function handleAdd() {
    if (!product) return;
    addItem(product);
    toast.success("Produk masuk keranjang");
  }

  return (
    <>
      <header className="fixed top-0 z-40 flex h-16 w-full items-center justify-between border-b border-[var(--sr-variant)] bg-[var(--sr-surface)]/90 px-4 backdrop-blur-md md:hidden">
        <button className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--sr-container)] text-[#1c1c19] hover:bg-[var(--sr-container-high)]" onClick={() => navigate(routes.home)} type="button">
          <Icon name="arrow_back" />
        </button>
        <div className="sr-display text-[18px] font-semibold">Detail Menu</div>
        <div className="h-10 w-10" />
      </header>

      {isLoading ? <div className="p-4 pt-20 text-sm font-bold text-[var(--sr-muted)] md:pt-6">Memuat detail produk dari API...</div> : null}
      {isError ? <div className="p-4 pt-20 text-sm font-bold text-[var(--sr-primary)] md:pt-6">Gagal memuat detail produk dari backend API.</div> : null}
      {!isLoading && !isError && !product ? <div className="p-4 pt-20 text-sm font-bold text-[var(--sr-muted)] md:pt-6">Produk tidak ditemukan.</div> : null}

      {product ? <div className="pt-16 md:grid md:grid-cols-8 md:items-start md:gap-6 md:px-4 md:pt-6">
        <section className="space-y-3 md:sticky md:top-24 md:col-span-4 lg:col-span-5">
          <div className="relative aspect-square w-full overflow-hidden rounded-b-[2rem] border-b border-[var(--sr-variant)] shadow-[0_4px_20px_rgba(0,0,0,0.05)] md:aspect-[4/3] md:rounded-lg md:border">
            {image ? <img alt={product.nama_produk} className="h-full w-full object-cover" src={image} /> : <div className="flex h-full w-full items-center justify-center bg-[var(--sr-container)] text-[var(--sr-outline)]"><Icon className="text-6xl" name="restaurant" /></div>}
            <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full border border-[var(--sr-green-soft)] bg-[var(--sr-green-soft)] px-3 py-1 text-xs font-medium text-[#1a7425] shadow-sm">
              <Icon className="text-[14px]" name="check_circle" />
              {product.status_tersedia && product.stok > 0 ? "Tersedia" : "Habis"}
            </div>
          </div>
          {image ? <div className="hidden gap-3 overflow-x-auto pb-3 md:flex">
            {[image].map((src, index) => (
              <button className={cn("h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border", index === 0 ? "border-[var(--sr-primary)]" : "border-[var(--sr-variant)] opacity-70")} key={index} type="button">
                <img alt={`Thumbnail ${index + 1}`} className="h-full w-full object-cover" src={src} />
              </button>
            ))}
          </div> : null}
        </section>

        <section className="flex flex-col gap-6 px-4 py-6 md:col-span-4 md:px-0 md:py-0 lg:col-span-3">
          <div>
            <span className="rounded bg-[var(--sr-container-high)] px-2 py-1 text-xs font-medium uppercase tracking-wider text-[var(--sr-yellow)]">Menu Utama</span>
            <h1 className="sr-display mt-3 text-[28px] font-bold leading-9">{product.nama_produk}</h1>
            <p className="sr-display mt-1 text-2xl font-bold leading-8 text-[var(--sr-primary)]">{formatRupiah(product.harga)}</p>
          </div>
          <hr className="border-[var(--sr-variant)]" />
          <div className="space-y-3">
            <h2 className="text-sm font-bold">Deskripsi</h2>
            <p className="leading-6 text-[var(--sr-muted)]">{product.deskripsi}</p>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">Pilih Level Pedas</h2>
              <span className="rounded bg-[var(--sr-primary-container)]/20 px-2 py-0.5 text-xs font-medium text-[var(--sr-primary)]">*Wajib</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {levels.map((level, index) => (
                <button className={cn("rounded-lg px-4 py-3 text-sm font-bold transition-colors", index === 1 ? "border-2 border-[var(--sr-primary)] bg-[var(--sr-primary-container)]/10 text-[var(--sr-primary)]" : "border border-[var(--sr-variant)] bg-[var(--sr-surface)] text-[#1c1c19] hover:bg-[var(--sr-container)]")} key={level} type="button">
                  {level}
                </button>
              ))}
            </div>
          </div>
          <label className="space-y-3">
            <span className="block text-sm font-bold">Catatan Khusus (Opsional)</span>
            <textarea className="sr-input min-h-20 resize-none" placeholder="Contoh: Kuah dibanyakin, jangan pakai sayur..." rows={2} />
          </label>
          <div className="hidden md:block md:flex-grow" />
          <div className="fixed bottom-0 left-0 z-30 flex w-full items-center gap-4 border-t border-[var(--sr-variant)] bg-[var(--sr-surface)]/95 p-4 pb-[calc(16px+env(safe-area-inset-bottom))] shadow-[0_-8px_10px_0_rgba(0,0,0,0.08)] backdrop-blur-md md:static md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <div className="flex h-12 shrink-0 items-center rounded-lg border border-[var(--sr-variant)] bg-[var(--sr-container)]">
              <button className="flex h-full w-12 items-center justify-center rounded-l-lg text-[var(--sr-muted)] hover:bg-[var(--sr-container-high)]" type="button">
                <Icon name="remove" />
              </button>
              <span className="w-8 text-center text-sm font-bold">1</span>
              <button className="flex h-full w-12 items-center justify-center rounded-r-lg text-[var(--sr-green)] hover:bg-[var(--sr-green-soft)]/50" type="button">
                <Icon name="add" />
              </button>
            </div>
            <button className="sr-button-primary flex flex-grow items-center justify-center gap-2" onClick={handleAdd} type="button">
              <Icon className="text-[20px]" name="shopping_basket" />
              Tambah - {formatRupiah(product.harga)}
            </button>
          </div>
        </section>
      </div> : null}
    </>
  );
};

export default DetailProduk;
