import { PARAM_RULES } from "../constants";

export const joinRelatedQueryParams = (arr: [string, string | string[]][]) => {
  const { MIN_AMOUNT, MAX_AMOUNT, DATE_FROM, DATE_TO } = PARAM_RULES;

  const map = new Map();

  arr.forEach(([key, value]) => {
    if (key === MIN_AMOUNT.NAME || key === MAX_AMOUNT.NAME) {
      if (map.has("amount")) {
        map.get("amount")[key] = value;
      } else {
        map.set("amount", { [key]: value });
      }
    } else if (key === DATE_FROM.NAME || key === DATE_TO.NAME) {
      if (map.has("date")) {
        map.get("date")[key] = value;
      } else {
        map.set("date", { [key]: value });
      }
    } else {
      map.set(key, value);
    }
  });

  return [...map.entries()];
};
