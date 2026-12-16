import { useSearchParams } from "react-router";
import { PARAM_RULES } from "../constants";
import {
  filterArray,
  isValidDate,
  isValidNumber,
  isValidString,
} from "../utils";
import { useEffect } from "react";

export const useInvoiceQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    PAGE,
    LIMIT,
    SORT_BY,
    SORT_ORDER,
    SERIES,
    CUSTOMER,
    MIN_AMOUNT,
    MAX_AMOUNT,
    DATE_FROM,
    DATE_TO,
  } = PARAM_RULES;

  const page = searchParams.get(PAGE.NAME);
  const limit = searchParams.get(LIMIT.NAME);
  const sortBy = searchParams.get(SORT_BY.NAME);
  const sortOrder = searchParams.get(SORT_ORDER.NAME);
  const series = searchParams.getAll(SERIES.NAME);
  const customer = searchParams.get(CUSTOMER.NAME);
  const minAmount = searchParams.get(MIN_AMOUNT.NAME);
  const maxAmount = searchParams.get(MAX_AMOUNT.NAME);
  const dateFrom = searchParams.get(DATE_FROM.NAME);
  const dateTo = searchParams.get(DATE_TO.NAME);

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
    series: filterArray(series),
    customer: customer && isValidString(customer) ? customer : null,
    minAmount:
      minAmount && isValidNumber(minAmount, MIN_AMOUNT.MIN, MIN_AMOUNT.MAX)
        ? minAmount
        : null,
    maxAmount:
      maxAmount && isValidNumber(maxAmount, MAX_AMOUNT.MIN, MAX_AMOUNT.MAX)
        ? maxAmount
        : null,
    dateFrom: dateFrom && isValidDate(dateFrom) ? dateFrom : null,
    dateTo: dateTo && isValidDate(dateTo) ? dateTo : null,
  };

  useEffect(() => {
    const updates: Record<string, string | string[] | null> = {};

    if (page !== queryParams.page) updates[PAGE.NAME] = queryParams.page;
    if (limit !== queryParams.limit) updates[LIMIT.NAME] = queryParams.limit;
    if (sortBy !== queryParams.sortBy)
      updates[SORT_BY.NAME] = queryParams.sortBy;
    if (sortOrder !== queryParams.sortOrder)
      updates[SORT_ORDER.NAME] = queryParams.sortOrder;
    if (series.length !== queryParams.series.length)
      updates[SERIES.NAME] = queryParams.series;
    if (customer !== queryParams.customer)
      updates[CUSTOMER.NAME] = queryParams.customer;
    if (minAmount !== queryParams.minAmount)
      updates[MIN_AMOUNT.NAME] = queryParams.minAmount;
    if (maxAmount !== queryParams.maxAmount)
      updates[MAX_AMOUNT.NAME] = queryParams.maxAmount;
    if (dateFrom !== queryParams.dateFrom)
      updates[DATE_FROM.NAME] = queryParams.dateFrom;
    if (dateTo !== queryParams.dateTo)
      updates[DATE_TO.NAME] = queryParams.dateTo;

    if (Object.keys(updates).length > 0) {
      setSearchParams(
        (prev) => {
          const updatedParams = new URLSearchParams(prev);

          Object.entries(updates).forEach(([key, value]) => {
            if (value === null) {
              updatedParams.delete(key);
              return;
            }
            if (Array.isArray(value)) {
              updatedParams.delete(key);
              value.forEach((arrItem) => updatedParams.append(key, arrItem));
              return;
            }

            updatedParams.set(key, value);
          });

          return updatedParams;
        },
        { replace: true },
      );
    }
  }, [
    page,
    limit,
    sortBy,
    sortOrder,
    series,
    customer,
    minAmount,
    maxAmount,
    dateFrom,
    dateTo,
    setSearchParams,
  ]);

  return { queryParams, setQueryParams: setSearchParams };
};
