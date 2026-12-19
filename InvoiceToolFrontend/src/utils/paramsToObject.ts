import { PARAM_RULES } from "../constants";

export const paramsToObject = (array: string[][]) =>
  array.reduce<Record<string, string | string[]>>((acc, [key, value]) => {
    const currentParam = Object.values(PARAM_RULES).find(
      (item) => item.NAME === key,
    );

    if (acc[key] === undefined) {
      acc[key] = value;
    } else if (Array.isArray(acc[key])) {
      acc[key].push(value);
    } else if (acc[key] && currentParam?.ALLOW_MULTIPLE) {
      acc[key] = [acc[key], value];
    } else {
      acc[key] = value;
    }

    return acc;
  }, {});
