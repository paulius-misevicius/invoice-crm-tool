import { PARAM_RULES } from "../../constants";

export const LIST_PROPERTIES = PARAM_RULES.SORT_BY.ALLOWED_VALUES.map(
  (prop) => {
    const firstLetter = prop.charAt(0).toUpperCase();
    const remainder = prop.slice(1);

    return firstLetter + remainder;
  },
);
