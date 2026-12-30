import type { InvoiceItemCreateRequest } from "./InvoiceItemCreateRequest.types";

export interface InvoiceCreateRequest {
  sellerId: number;
  customerId: number;
  seriesName: string;
  invoiceNumber: number;
  issuedOn: string;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber: string | null;
  sellerRegistrationNumber: string | null;
  customerName: string;
  customerAddress: string | null;
  customerVATNumber: string | null;
  customerRegistrationNumber: string | null;
  invoiceItems: InvoiceItemCreateRequest[];
}
