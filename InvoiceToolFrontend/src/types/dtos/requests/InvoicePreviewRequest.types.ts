export interface InvoicePreviewRequest {
  seriesName: string;
  invoiceNumber: number;
  issuedOn: string;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber?: string;
  sellerRegistrationNumber: string;
  customerName: string;
  customerAddress?: string;
  customerVATNumber?: string;
  customerRegistrationNumber?: string;
  invoiceItems: {
    lineNumber: number;
    name: string;
    quantity: number;
    price: number;
  }[];
}
