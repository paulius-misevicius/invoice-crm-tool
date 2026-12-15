import { useSearchParams } from "react-router";
import { PARAM_RULES } from "../constants";
import { isValidNumber } from "../utils";
import { useEffect } from "react";

export const useInvoiceQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = searchParams.get("page");
  const limit = searchParams.get("limit");

  const queryParams = {
    page:
      !page || !isValidNumber(page, PARAM_RULES.PAGE.MIN, PARAM_RULES.PAGE.MAX)
        ? PARAM_RULES.PAGE.DEFAULT
        : page,
    limit:
      !limit ||
      !isValidNumber(limit, PARAM_RULES.LIMIT.MIN, PARAM_RULES.LIMIT.MAX) ||
      !PARAM_RULES.LIMIT.ALLOWED_VALUES.includes(limit)
        ? PARAM_RULES.LIMIT.DEFAULT
        : limit,
  };

  useEffect(() => {
    const updates: Record<string, string> = {};

    if (page !== queryParams.page) updates.page = queryParams.page;
    if (limit !== queryParams.limit) updates.limit = queryParams.limit;

    if (Object.keys(updates).length > 0) {
      setSearchParams(
        (prev) => {
          const updatedParams = new URLSearchParams(prev);

          Object.entries(updates).forEach(([key, value]) => {
            updatedParams.set(key, value);
          });

          return updatedParams;
        },
        { replace: true },
      );
    }
  }, [page, limit, setSearchParams]);

  return { queryParams, setQueryParams: setSearchParams };
};
