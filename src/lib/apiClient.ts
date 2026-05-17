import { env } from "../config/env";
import type { ApiEnvelope, NormalizedApiError } from "../types/api";

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: BodyInit | Record<string, unknown>;
};

export class ApiError extends Error {
  status?: number;
  errors?: unknown;

  constructor({ errors, message, status }: NormalizedApiError) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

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

  if (!response.ok || isFailedEnvelope(payload)) {
    const errorPayload = payload as ApiEnvelope<T>;
    throw new ApiError(normalizeApiError(errorPayload, response.status));
  }

  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as ApiEnvelope<T>).data as T;
  }

  return payload as T;
}

export function normalizeApiError(error: unknown, fallbackStatus?: number): NormalizedApiError {
  if (error instanceof ApiError) {
    return { errors: error.errors, message: error.message, status: error.status };
  }

  const envelope = error && typeof error === "object" ? (error as ApiEnvelope<unknown>) : null;
  const status = fallbackStatus;
  const message = status ? messageForStatus(status, envelope?.message ?? envelope?.detail) : getErrorMessage(error);

  return {
    errors: envelope?.errors,
    message,
    status,
  };
}

function isFailedEnvelope<T>(payload: ApiEnvelope<T> | T): payload is ApiEnvelope<T> {
  return Boolean(payload && typeof payload === "object" && "success" in payload && payload.success === false);
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }
  return "Terjadi kesalahan. Silakan coba lagi.";
}

function messageForStatus(status: number, fallback?: string) {
  if (status === 400 || status === 422) {
    return fallback || "Data yang dikirim belum valid.";
  }
  if (status === 401) {
    return "Sesi tidak valid. Silakan coba lagi.";
  }
  if (status === 403) {
    return "Anda tidak memiliki akses.";
  }
  if (status === 404) {
    return "Data tidak ditemukan.";
  }
  if (status === 429) {
    return "Terlalu banyak permintaan. Silakan coba lagi beberapa saat.";
  }
  if (status >= 500) {
    return "Terjadi kesalahan server. Silakan coba lagi nanti.";
  }
  return fallback || `HTTP ${status}`;
}
