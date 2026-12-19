import { PARAM_RULES } from "../constants";

export const validateQueryParams = (params: [string, string][]) => {
  return params
    .map(([key, value]) => {
      const currentParam = Object.values(PARAM_RULES).find(
        (item) => item.NAME === key,
      );

      if (!currentParam) return;

      const validatedValue = currentParam.VALIDATE(value);

      if (validatedValue === "") return;

      return [key, validatedValue];
    })
    .filter((item) => item != null);
};
