export interface PageFilter {
  page: number;
  limit: number;
}

export interface PageMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export function getOffset({ page, limit }: PageFilter): number {
  return (page - 1) * limit;
}

export function createPageMeta(
  { page, limit }: PageFilter,
  totalItems: number
): PageMeta {
  const totalPages = Math.ceil(totalItems / limit);

  return {
    page,
    limit,
    totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1 && totalPages > 0,
  };
}
