import type { InvoiceItemResponse } from "./InvoiceItemResponse.types";

export interface InvoiceDefaultResponse {
  id: null;
  sellerId: number;
  customerId: null;
  seriesName: string;
  invoiceNumber: number;
  invoiceAmount: number;
  issuedOn: string;
  updatedOn: null;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber: string;
  sellerRegistrationNumber: string;
  customerName: null;
  customerAddress: null;
  customerVATNumber: null;
  customerRegistrationNumber: null;
  invoiceItems: InvoiceItemResponse[];
}
