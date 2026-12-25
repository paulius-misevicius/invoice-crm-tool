import type { InvoiceItemResponse } from "./InvoiceItemResponse.types";

export interface InvoiceResponse {
  id: number;
  sellerId: number;
  customerId: number;
  invoiceSeriesId: number;
  seriesName: string;
  invoiceNumber: number;
  invoiceAmount: number;
  issuedOn: string;
  updatedOn: string;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber: string;
  sellerRegistrationNumber: string;
  customerName: string;
  customerAddress: string;
  customerVATNumber: string;
  customerRegistrationNumber: string;
  invoiceItems: InvoiceItemResponse[];
}
