export interface FilterLabelProps {
  removeFilter: (name: string) => void;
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
