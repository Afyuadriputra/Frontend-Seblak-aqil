import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import { env } from "../config/env";

export const APP_TIME_ZONE = "Asia/Jakarta";
export const APP_TIME_ZONE_LABEL = "WIB";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRupiah(value: number | string | null | undefined) {
  return new Intl.NumberFormat("id-ID", {
    currency: "IDR",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(Number(value || 0));
}

export function formatTanggal(value: string | null | undefined) {
  if (!value) return "-";
  const formatted = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    hour12: false,
    timeStyle: "short",
    timeZone: APP_TIME_ZONE,
  }).format(new Date(value));
  return `${formatted} ${APP_TIME_ZONE_LABEL}`;
}

export function formatJam(value: string | null | undefined) {
  if (!value) return "-";
  const formatted = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    hour12: false,
    minute: "2-digit",
    timeZone: APP_TIME_ZONE,
  }).format(new Date(value));
  return `${formatted} ${APP_TIME_ZONE_LABEL}`;
}

export function resolveAssetUrl(path: string | null | undefined) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${env.apiBaseUrl}/${path.replace(/\\/g, "/").replace(/^\/+/, "")}`;
}
