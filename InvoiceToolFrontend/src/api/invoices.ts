import type { PaginatedResponse } from "../types";
import type { InvoiceResponse } from "../types/dtos";
import type { QueryParams } from "../types/QueryParams";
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
