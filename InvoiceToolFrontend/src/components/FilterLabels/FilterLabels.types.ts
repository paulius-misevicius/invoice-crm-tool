import type { ActiveFilters } from "../../types/ActiveFilters.types";

export interface FilterLabelProps {
  removeFilter: (name: string) => void;
  activeFilters: ActiveFilters;
}
