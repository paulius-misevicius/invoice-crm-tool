import { createContext } from "react";
import { Outlet, useSearchParams } from "react-router";
import type { QueryParamsContextProps } from "./QueryParamsShell.types";
import { DEFAULT_QUERY_PARAMS } from "../../constants";

export const QueryParamsContext = createContext<QueryParamsContextProps | null>(
  null,
);

const isValidNumber = (number: number) => {
  return Number.isInteger(number) && Number.isSafeInteger(number) && number > 0;
};

export const QueryParamsShell = () => {
  const [searchParams, setSearchParams] = useSearchParams({
    page: DEFAULT_QUERY_PARAMS.page,
    limit: DEFAULT_QUERY_PARAMS.limit,
  });

  const page = Number(searchParams.get("page"));
  const limit = Number(searchParams.get("limit"));

  const isValidPage = isValidNumber(page);
  const isValidLimit = isValidNumber(limit) && limit <= 100;
  const isInvalid = !isValidPage || !isValidLimit;

  const params = {
    page: page,
    limit: limit,
  };

  if (isInvalid) {
    return <h1>Invalid query</h1>;
  }

  return (
    <QueryParamsContext.Provider value={{ params, setSearchParams }}>
      <Outlet />
    </QueryParamsContext.Provider>
  );
};
