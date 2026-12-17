import type { SetURLSearchParams } from "react-router";
import type { QueryParams } from "../../types";

export interface FilterBarProps {
  queryParams: QueryParams;
  setQueryParams: SetURLSearchParams;
  toggleModal: () => void;
}
