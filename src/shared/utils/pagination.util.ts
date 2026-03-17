import type { Paginated } from '../interfaces/paginated.interface';

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export const buildPagination = (params: PaginationParams) => {
  const page = params.page ?? 1;
  const limit = params.limit ?? 20;
  const skip = (page - 1) * limit;
  return { page, limit, skip, take: limit };
};

export const toPaginated = <T>(
  items: T[],
  total: number,
  page: number,
  limit: number,
): Paginated<T> => ({
  items,
  total,
  page,
  limit,
});
