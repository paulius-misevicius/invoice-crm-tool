import type { SetURLSearchParams } from "react-router";
import type { ParamName } from "../types";

export const addQueryParams = (
  params: [ParamName, number | string][],
  setQueryParams: SetURLSearchParams,
) => {
  setQueryParams((prev) => {
    const updatedParams = new URLSearchParams(prev);

    params.forEach(([key, value]) => {
      const keyString = key.toString();
      const valueString = value.toString();

      updatedParams.set(keyString, valueString);
    });

    return updatedParams;
  });
};
