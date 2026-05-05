export type ApiEnvelope<T> = {
  data?: T;
  message?: string;
  detail?: string;
};

export type Paginated<T> = {
  items: T[];
  total?: number;
  page?: number;
  limit?: number;
};
