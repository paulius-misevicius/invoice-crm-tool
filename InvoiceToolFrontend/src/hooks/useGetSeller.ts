import { useQuery } from "@tanstack/react-query";
import { getSeller } from "../api";

export const useGetSeller = (sellerId: number | string) => {
  const query = useQuery({
    queryKey: ["get-seller", Number(sellerId)],
    queryFn: () => getSeller(sellerId),
  });

  return query;
};
