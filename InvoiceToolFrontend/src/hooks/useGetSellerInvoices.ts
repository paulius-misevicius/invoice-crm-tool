import { useQuery } from "@tanstack/react-query";
import { getSellerInvoices } from "../api";

export const useGetSellerInvoices = (
  sellerId: number,
  page: number,
  limit: number,
) => {
  const { data: body, ...query } = useQuery({
    queryKey: ["get-seller-invoices", page, limit],
    queryFn: () => getSellerInvoices(sellerId, page, limit),
  });

  return { body, ...query };
};
