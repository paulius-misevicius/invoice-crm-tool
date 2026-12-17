import type { SetURLSearchParams } from "react-router";
import { PARAM_RULES } from "../constants";

export const removeQueryParams = (
  params: string[],
  setQueryParams: SetURLSearchParams,
) => {
  const { AMOUNT, DATE } = PARAM_RULES;

  setQueryParams((prev) => {
    const updatedParams = new URLSearchParams(prev);

    params.forEach((p) => {
      switch (p) {
        case AMOUNT.NAME:
          updatedParams.delete(AMOUNT.MIN_AMOUNT.NAME);
          updatedParams.delete(AMOUNT.MAX_AMOUNT.NAME);
          break;
        case DATE.NAME:
          updatedParams.delete(DATE.DATE_FROM.NAME);
          updatedParams.delete(DATE.DATE_TO.NAME);
          break;
        default:
          updatedParams.delete(p);
      }
    });
    return updatedParams;
  });
};
