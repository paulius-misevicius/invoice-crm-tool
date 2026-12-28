import type { QueryParams } from "../types";
import type { SellerResponse } from "../types/dtos/responses/SellerResponse.types";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/sellers";

export const getSeller = async (
  sellerId: string | number,
  params?: QueryParams,
  options?: RequestInit,
): Promise<SellerResponse> => {
  return await apiFetch<SellerResponse>(
    `${ENDPOINT}/${sellerId}`,
    params,
    options,
  );
};
