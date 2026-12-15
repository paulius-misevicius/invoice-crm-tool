import type { SetURLSearchParams } from "react-router";
import type { QueryParams } from "../../types";

export interface PaginationBarProps {
  totalPages: number;
  queryParams: QueryParams;
  setQueryParams: SetURLSearchParams;
}
