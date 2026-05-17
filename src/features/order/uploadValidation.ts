export const MAX_PAYMENT_PROOF_SIZE_MB = 2;
export const MAX_PAYMENT_PROOF_SIZE_BYTES = MAX_PAYMENT_PROOF_SIZE_MB * 1024 * 1024;
export const ALLOWED_PAYMENT_PROOF_EXTENSIONS = ["jpg", "jpeg", "png", "webp"] as const;
export const ALLOWED_PAYMENT_PROOF_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

const DANGEROUS_EXTENSIONS = new Set(["svg", "php", "js", "html", "exe", "sh"]);

export function validatePaymentProofFile(file: File): string | null {
  const filename = file.name.trim();
  const extensionParts = filename.toLowerCase().split(".").slice(1);
  const extension = extensionParts.at(-1) ?? "";

  if (!filename || !extension) {
    return "Nama file tidak valid.";
  }
  if (extensionParts.some((part) => DANGEROUS_EXTENSIONS.has(part))) {
    return "Nama file tidak valid.";
  }
  if (!ALLOWED_PAYMENT_PROOF_EXTENSIONS.includes(extension as (typeof ALLOWED_PAYMENT_PROOF_EXTENSIONS)[number])) {
    return "Tipe file tidak diizinkan. Gunakan JPG, JPEG, PNG, atau WEBP.";
  }
  if (!ALLOWED_PAYMENT_PROOF_MIME_TYPES.includes(file.type as (typeof ALLOWED_PAYMENT_PROOF_MIME_TYPES)[number])) {
    return "MIME type file tidak valid.";
  }
  if (file.size <= 0) {
    return "File tidak boleh kosong.";
  }
  if (file.size > MAX_PAYMENT_PROOF_SIZE_BYTES) {
    return `Ukuran file maksimal ${MAX_PAYMENT_PROOF_SIZE_MB} MB.`;
  }

  return null;
}
