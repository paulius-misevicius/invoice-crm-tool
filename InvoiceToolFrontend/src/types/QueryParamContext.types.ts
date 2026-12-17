import type { SetURLSearchParams } from "react-router";
import type { QueryParams } from "./QueryParams.types";

export interface QueryParamContextProps {
  queryParams: QueryParams;
  setQueryParams: SetURLSearchParams;
}
