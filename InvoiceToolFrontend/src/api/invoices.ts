import type { PaginatedResponse } from "../types";
import type { InvoiceResponse } from "../types/dtos";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/invoices";

export const getSellerInvoices = async (
  sellerId: number,
  page: number,
  limit: number,
): Promise<PaginatedResponse<InvoiceResponse>> => {
  return await apiFetch<PaginatedResponse<InvoiceResponse>>(
    `${ENDPOINT}/seller/${sellerId}?page=${page}&limit=${limit}`,
  );
};
