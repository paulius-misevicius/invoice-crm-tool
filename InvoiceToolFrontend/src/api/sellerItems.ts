import type { SellerItemResponse } from "../types";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/seller-items";

export const getSellerItems = async (
  sellerId: number | string,
): Promise<SellerItemResponse[]> => {
  return await apiFetch<SellerItemResponse[]>(`${ENDPOINT}/seller/${sellerId}`);
};

export const getDefaultSellerItem = async (
  sellerId: number | string,
): Promise<SellerItemResponse> => {
  return await apiFetch<SellerItemResponse>(
    `${ENDPOINT}/seller/${sellerId}/default`,
  );
};
