import type { SetURLSearchParams } from "react-router";

export interface SortButtonProps {
  prop: string;
  isActive: boolean;
  sortOrder: string;
  setQueryParams: SetURLSearchParams;
}
