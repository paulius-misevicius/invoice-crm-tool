import { POSSIBLE_FILTERS } from "../constants";
import type { QueryParams } from "../types";

export const getActiveFilters = (params: QueryParams) => {
  return Object.entries(params).filter(([key, value]) => {
    const isEmptyArray = Array.isArray(value) && value.length < 1;
    const isEmptyObject =
      value &&
      typeof value === "object" &&
      Object.values(value).every((item) => item === null);

    return (
      value && !isEmptyArray && !isEmptyObject && POSSIBLE_FILTERS.includes(key)
    );
  });
};
