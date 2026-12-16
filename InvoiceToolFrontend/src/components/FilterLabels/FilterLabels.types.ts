export interface FilterLabelProps {
  activeFilters: [
    string,
    (
      | string
      | string[]
      | {
          minAmount: string | null;
          maxAmount: string | null;
        }
      | {
          dateFrom: string | null;
          dateTo: string | null;
        }
      | null
    ),
  ][];
}
