import type { PaginatedResponse, QueryParams } from "../types";
import type { InvoiceResponse } from "../types/dtos";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/invoices";

export const getSellerInvoices = async (
  sellerId: number,
  params: QueryParams,
  options?: RequestInit,
): Promise<PaginatedResponse<InvoiceResponse>> => {
  return await apiFetch<PaginatedResponse<InvoiceResponse>>(
    `${ENDPOINT}/seller/${sellerId}`,
    params,
    options,
  );
};
