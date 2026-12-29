import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getSellerCustomers } from "../api";

export const useGetSellerCustomers = (
  sellerId: number,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getSellerCustomers>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-seller-customers", Number(sellerId)],
    queryFn: () => getSellerCustomers(sellerId),
    ...options,
  });

  return query;
};
