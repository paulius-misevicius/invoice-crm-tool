import type { CustomerResponse } from "../types";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/customers";

export const getSellerCustomers = async (
  sellerId: number,
): Promise<CustomerResponse[]> => {
  return await apiFetch<CustomerResponse[]>(`${ENDPOINT}/seller/${sellerId}`);
};
