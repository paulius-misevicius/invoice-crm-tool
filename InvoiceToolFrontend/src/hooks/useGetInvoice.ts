import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getInvoice } from "../api";

export const useGetInvoice = (
  invoiceId: number | string,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getInvoice>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-invoice", Number(invoiceId)],
    queryFn: () => getInvoice(invoiceId),
    ...options,
  });

  return query;
};
