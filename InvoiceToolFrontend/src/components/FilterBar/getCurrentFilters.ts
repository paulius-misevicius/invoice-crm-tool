import { PARAM_RULES } from "../../constants";
import type { QueryParams } from "../../types";

export const getCurrentFilters = (queryParams: QueryParams) => {
  return Object.values(PARAM_RULES)
    .flatMap(({ NAME, PARAM_TYPE }) => {
      const value = queryParams[NAME];
      const isEmptyArray = Array.isArray(value) && value.length < 1;

      if (PARAM_TYPE !== "filter" || !value || isEmptyArray) return [];

      return {
        name: NAME,
        value,
      };
    })
    .filter(Boolean);
};
