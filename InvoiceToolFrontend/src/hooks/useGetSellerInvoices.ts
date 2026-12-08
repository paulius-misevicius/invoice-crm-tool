import { useQuery } from "@tanstack/react-query";
import { getSellerInvoices } from "../api";

export const useGetSellerInvoices = (sellerId: number) => {
  const { data: invoices, ...query } = useQuery({
    queryKey: ["get-seller-invoices", sellerId],
    queryFn: () => getSellerInvoices(sellerId),
  });

  return { invoices, ...query };
};
