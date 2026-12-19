import type { QueryParams } from "../types";

export const paramsToArray = (obj: QueryParams) => {
  return Object.entries(obj).flatMap(([key, value]) =>
    Array.isArray(value) ? value.map((v) => [key, v]) : [[key, value]],
  );
};
