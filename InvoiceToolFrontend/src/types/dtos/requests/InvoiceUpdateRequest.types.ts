export interface InvoiceUpdateRequest {
  sellerId: number;
  customerId: number;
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
