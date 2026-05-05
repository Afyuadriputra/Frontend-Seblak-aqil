import { env } from "../config/env";
import type { ApiEnvelope } from "../types/api";

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown>;
};

export async function apiClient<T>(path: string, options: RequestOptions = {}) {
  const headers = new Headers(options.headers);
  const body = options.body;
  const isFormData = body instanceof FormData;

  if (!headers.has("Content-Type") && body && !isFormData) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${env.apiBaseUrl}${path}`, {
    ...options,
    body: isFormData || typeof body === "string" ? body : JSON.stringify(body),
    headers,
  });

  const payload = (await response.json().catch(() => ({}))) as ApiEnvelope<T> | T;

  if (!response.ok) {
    const errorPayload = payload as ApiEnvelope<T>;
    throw new Error(errorPayload.message || errorPayload.detail || `HTTP ${response.status}`);
  }

  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as ApiEnvelope<T>).data as T;
  }

  return payload as T;
}
