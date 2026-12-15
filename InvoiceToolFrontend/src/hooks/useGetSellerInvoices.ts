import { useQuery } from "@tanstack/react-query";
import { getSellerInvoices } from "../api";
import type { QueryParams } from "../types/QueryParams";

export const useGetSellerInvoices = (
  sellerId: number,
  queryParams: QueryParams,
) => {
  const { data: body, ...query } = useQuery({
    queryKey: ["get-seller-invoices", queryParams],
    queryFn: () => getSellerInvoices(sellerId, queryParams),
  });

  return { body, ...query };
};
