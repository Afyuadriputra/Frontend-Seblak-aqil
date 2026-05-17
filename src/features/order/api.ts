import { apiClient } from "../../lib/apiClient";
import type { TrackedOrder, TrackOrderPayload, UploadPaymentProofResponse } from "../../types/order";

export function trackOrder(payload: TrackOrderPayload) {
  return apiClient<TrackedOrder>("/pesanan/lacak", {
    body: payload,
    method: "POST",
  });
}

export function uploadPaymentProof(kodePesanan: string, noTelepon: string, file: File) {
  const formData = new FormData();
  formData.append("kode_pesanan", kodePesanan);
  formData.append("no_telepon", noTelepon);
  formData.append("file", file);
  return apiClient<UploadPaymentProofResponse>("/bukti-pembayaran/upload-tanpa-login", {
    body: formData,
    method: "POST",
  });
}
