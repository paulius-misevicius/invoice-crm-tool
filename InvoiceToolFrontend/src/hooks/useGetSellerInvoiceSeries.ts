import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getSellerInvoiceSeries } from "../api";

export const useGetSellerInvoiceSeries = (
  sellerId: number,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getSellerInvoiceSeries>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-seller-invoice-series", Number(sellerId)],
    queryFn: () => getSellerInvoiceSeries(sellerId),
    ...options,
  });

  return query;
};
