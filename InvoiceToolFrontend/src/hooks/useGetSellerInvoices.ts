import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getSellerInvoices } from "../api";
import type { QueryParams } from "../types";

export const useGetSellerInvoices = (
  sellerId: number,
  queryParams: QueryParams,
) => {
  const query = useQuery({
    queryKey: ["get-seller-invoices", queryParams],
    queryFn: () => getSellerInvoices(sellerId, queryParams),
    placeholderData: keepPreviousData,
  });

  return query;
};
