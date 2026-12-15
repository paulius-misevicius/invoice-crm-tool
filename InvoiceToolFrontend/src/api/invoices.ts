import type { PaginatedResponse, QueryParams } from "../types";
import type { InvoiceResponse } from "../types/dtos";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/invoices";

export const getSellerInvoices = async (
  sellerId: number,
  queryParams: QueryParams,
): Promise<PaginatedResponse<InvoiceResponse>> => {
  const params = new URLSearchParams(queryParams);

  return await apiFetch<PaginatedResponse<InvoiceResponse>>(
    `${ENDPOINT}/seller/${sellerId}?${params}`,
  );
};
