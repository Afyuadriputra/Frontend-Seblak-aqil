import { apiClient } from "../../lib/apiClient";
import type { CreateOrderPayload, OrderSummary } from "../../types/order";
import type { PaymentMethod } from "../../types/payment";

export function getPaymentMethods() {
  return apiClient<PaymentMethod[]>("/metode-pembayaran/aktif");
}

export function createOrder(payload: CreateOrderPayload) {
  return apiClient<OrderSummary>("/pesanan", {
    body: payload,
    method: "POST",
  });
}
