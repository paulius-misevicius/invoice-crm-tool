import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { getDefaultSellerItem } from "../api";

export const useGetDefaultSellerItem = (
  sellerId: number | string,
  options?: Omit<
    UseQueryOptions<Awaited<ReturnType<typeof getDefaultSellerItem>>>,
    "queryKey" | "queryFn"
  >,
) => {
  const query = useQuery({
    queryKey: ["get-default-seller-item", Number(sellerId)],
    queryFn: () => getDefaultSellerItem(sellerId),
    ...options,
  });

  return query;
};
