export type QueryParams = {
  page: string;
  limit: string;
  sortBy: string;
  sortOrder: string;
  series: string[];
  customer: string | null;
  amount: {
    minAmount: string | null;
    maxAmount: string | null;
  };
  date: {
    dateFrom: string | null;
    dateTo: string | null;
  };
};
