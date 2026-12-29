import { useQuery } from "@tanstack/react-query";
import { getInvoice } from "../api";

export const useGetInvoice = (invoiceId: number | string) => {
  const query = useQuery({
    queryKey: ["get-invoice", Number(invoiceId)],
    queryFn: () => getInvoice(invoiceId),
  });

  return query;
};
