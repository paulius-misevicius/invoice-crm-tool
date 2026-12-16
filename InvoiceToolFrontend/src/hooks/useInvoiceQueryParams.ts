import { useSearchParams } from "react-router";
import { PARAM_RULES } from "../constants";
import { isValidNumber } from "../utils";
import { useEffect } from "react";

export const useInvoiceQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { PAGE, LIMIT, SORT_BY, SORT_ORDER } = PARAM_RULES;

  const page = searchParams.get(PAGE.NAME);
  const limit = searchParams.get(LIMIT.NAME);
  const sortBy = searchParams.get(SORT_BY.NAME);
  const sortOrder = searchParams.get(SORT_ORDER.NAME);

  const queryParams = {
    page:
      !page || !isValidNumber(page, PAGE.MIN, PAGE.MAX)
        ? PAGE.VALUES.DEFAULT
        : page,
    limit:
      !limit ||
      !isValidNumber(limit, LIMIT.MIN, LIMIT.MAX) ||
      !LIMIT.ALLOWED_VALUES.includes(limit)
        ? LIMIT.VALUES.DEFAULT
        : limit,
    sortBy:
      !sortBy || !SORT_BY.ALLOWED_VALUES.includes(sortBy)
        ? SORT_BY.VALUES.DEFAULT
        : sortBy,
    sortOrder:
      !sortOrder || !SORT_ORDER.ALLOWED_VALUES.includes(sortOrder)
        ? SORT_ORDER.VALUES.DEFAULT
        : sortOrder,
  };

  useEffect(() => {
    const updates: Record<string, string> = {};

    if (page !== queryParams.page) updates.page = queryParams.page;
    if (limit !== queryParams.limit) updates.limit = queryParams.limit;
    if (sortBy !== queryParams.sortBy) updates.sortBy = queryParams.sortBy;
    if (sortOrder !== queryParams.sortOrder)
      updates.sortOrder = queryParams.sortOrder;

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
  }, [page, limit, sortBy, sortOrder, setSearchParams]);

  return { queryParams, setQueryParams: setSearchParams };
};
