import { Outlet, useSearchParams } from "react-router";
import { validateQueryParams } from "../../utils";
import { createContext, useEffect, useMemo } from "react";
import { paramsToObject } from "../../utils/paramsToObject";
import type { QueryParamsContextProps } from "./QueryParamsShell.types";

export const QueryParamsContext = createContext<QueryParamsContextProps | null>(
  null,
);

export const QueryParamsShell = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const validatedParams = useMemo(() => {
    return validateQueryParams([...searchParams.entries()]);
  }, [searchParams]);

  const queryParams = useMemo(() => {
    return paramsToObject(validatedParams);
  }, [validatedParams]);

  const updateQueryParams = (params: Record<string, string | string[]>) => {
    setSearchParams((prev) => {
      const updatedParams = new URLSearchParams(prev);

      Object.entries(params).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          updatedParams.delete(key);

          value.forEach((v) => updatedParams.append(key, v));
          return;
        }

        updatedParams.set(key, value);
      });

      return updatedParams;
    });
  };

  const removeQueryParams = (params: string | string[]) => {
    setSearchParams((prev) => {
      const updatedParams = new URLSearchParams(prev);

      if (Array.isArray(params)) {
        params.forEach((p) => updatedParams.delete(p));

        return updatedParams;
      }

      updatedParams.delete(params);

      return updatedParams;
    });
  };

  useEffect(() => {
    const validatedSearchParams = new URLSearchParams(validatedParams);

    if (searchParams.toString() !== validatedParams.toString()) {
      setSearchParams(validatedSearchParams, { replace: true });
    }
  }, [validatedParams, searchParams, setSearchParams]);

  return (
    <QueryParamsContext.Provider
      value={{ queryParams, updateQueryParams, removeQueryParams }}
    >
      <Outlet />
    </QueryParamsContext.Provider>
  );
};
