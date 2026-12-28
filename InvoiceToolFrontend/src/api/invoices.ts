import type { PaginatedResponse, QueryParams } from "../types";
import type { InvoicePreviewRequest, InvoiceResponse } from "../types/dtos";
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

export const getInvoice = async (
  invoiceId: number | string,
): Promise<InvoiceResponse> => {
  return await apiFetch<InvoiceResponse>(`${ENDPOINT}/${invoiceId}`);
};

export const generateInvoicePreview = async (
  request: InvoicePreviewRequest,
): Promise<Blob> => {
  return await apiFetch<Blob>(
    `${ENDPOINT}/preview`,
    undefined,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    },
    "blob",
  );
};
