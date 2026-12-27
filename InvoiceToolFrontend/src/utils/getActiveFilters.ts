import { POSSIBLE_FILTERS } from "../constants";

export const getActiveFilters = (params: [string, string | string[]][]) => {
  return params.filter(([key, value]) => {
    const isEmptyArray = Array.isArray(value) && value.length < 1;

    return (
      value &&
      !isEmptyArray &&
      (POSSIBLE_FILTERS as readonly string[]).includes(key)
    );
  });
};
