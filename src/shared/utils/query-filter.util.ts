export type QueryValue = string | number | boolean;

export interface QueryFilterOptions {
  allowed: string[];
  query: Record<string, string | undefined>;
}

export const buildWhere = ({ allowed, query }: QueryFilterOptions): Record<string, unknown> => {
  const where: Record<string, unknown> = {};
  for (const key of allowed) {
    const value = query[key];
    if (!value) {
      continue;
    }
    if (value === 'true' || value === 'false') {
      where[key] = value === 'true';
      continue;
    }
    const numeric = Number(value);
    if (!Number.isNaN(numeric) && value.trim() !== '') {
      where[key] = numeric;
      continue;
    }
    where[key] = { contains: value, mode: 'insensitive' };
  }
  return where;
};
