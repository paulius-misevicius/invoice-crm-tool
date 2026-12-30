import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getDefaultInvoice } from "../api";

export const useGetDefaultInvoice = (
  sellerId: number | string,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getDefaultInvoice>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-default-invoice", Number(sellerId)],
    queryFn: () => getDefaultInvoice(sellerId),
    ...options,
  });

  return query;
};
