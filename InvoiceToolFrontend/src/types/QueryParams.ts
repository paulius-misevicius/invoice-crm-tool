export type QueryParams = {
  page: string;
  limit: string;
  sortBy: string;
  sortOrder: string;
  series: string[];
  customer: string | null;
  minAmount: string | null;
  maxAmount: string | null;
  dateFrom: string | null;
  dateTo: string | null;
};
