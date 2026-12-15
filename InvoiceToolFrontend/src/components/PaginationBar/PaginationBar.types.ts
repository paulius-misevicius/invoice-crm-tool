import type { SetURLSearchParams } from "react-router";
import type { QueryParams } from "../../types/QueryParams";

export interface PaginationBarProps {
  totalPages: number;
  queryParams: QueryParams;
  setQueryParams: SetURLSearchParams;
}
