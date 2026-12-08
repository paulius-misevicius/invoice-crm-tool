import type { InvoiceResponse } from "../types/dtos";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/invoices";

export const getSellerInvoices = async (
  sellerId: number,
): Promise<InvoiceResponse[]> => {
  return await apiFetch<InvoiceResponse[]>(`${ENDPOINT}/seller/${sellerId}`);
};
