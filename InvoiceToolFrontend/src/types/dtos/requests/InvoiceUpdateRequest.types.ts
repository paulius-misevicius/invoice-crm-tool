export interface InvoiceUpdateRequest {
  sellerId: number;
  customerId: number;
  seriesName: string;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber: string;
  sellerRegistrationNumber: string;
  customerName: string;
  customerAddress: string;
  customerVATNumber: string;
  customerRegistrationNumber: string;
  invoiceItems: {
    lineNumber: number;
    quantity: number;
    name: string;
    price: number;
  }[];
}
