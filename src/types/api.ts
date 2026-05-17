export type ApiEnvelope<T> = {
  success?: boolean;
  data?: T;
  meta?: PaginatedMeta;
  message?: string;
  detail?: string;
  errors?: unknown;
};

export type PaginatedMeta = {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
};

export type Paginated<T> = {
  items: T[];
  total?: number;
  page?: number;
  limit?: number;
};

export type NormalizedApiError = {
  status?: number;
  message: string;
  errors?: unknown;
};
