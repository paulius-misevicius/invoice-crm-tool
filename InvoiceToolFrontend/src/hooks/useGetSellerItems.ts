import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getSellerItems } from "../api";

export const useGetSellerItems = (
  sellerId: number | string,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getSellerItems>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-seller-items", Number(sellerId)],
    queryFn: () => getSellerItems(sellerId),
    ...options,
  });

  return query;
};
