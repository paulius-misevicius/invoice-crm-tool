import type { InvoiceSeriesResponse } from "../types";
import { apiFetch } from "./apiFetch";

const ENDPOINT = "/invoice-series";

export const getSellerInvoiceSeries = async (
  sellerId: number,
): Promise<InvoiceSeriesResponse[]> => {
  return await apiFetch<InvoiceSeriesResponse[]>(
    `${ENDPOINT}/seller/${sellerId}`,
  );
};
