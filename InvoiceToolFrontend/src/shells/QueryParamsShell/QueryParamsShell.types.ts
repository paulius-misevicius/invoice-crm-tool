import type { QueryParams } from "../../types";

export interface QueryParamsContextProps {
  queryParams: QueryParams;
  updateQueryParams: (params: QueryParams) => void;
  removeQueryParams: (params: string | string[]) => void;
}
