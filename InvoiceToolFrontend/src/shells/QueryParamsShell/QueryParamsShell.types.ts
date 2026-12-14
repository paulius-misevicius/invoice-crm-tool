import type { SetURLSearchParams } from "react-router";

export interface QueryParamsContextProps {
  params: {
    page: number;
    limit: number;
  };
  setSearchParams: SetURLSearchParams;
}
