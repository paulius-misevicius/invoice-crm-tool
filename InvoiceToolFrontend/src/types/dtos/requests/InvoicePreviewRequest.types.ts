export interface InvoicePreviewRequest {
  seriesName: string;
  invoiceNumber: number;
  issuedOn: string;
  sellerName: string;
  sellerAddress: string;
  sellerVATNumber: string | null;
  sellerRegistrationNumber: string;
  customerName: string | null;
  customerAddress: string | null;
  customerVATNumber: string | null;
  customerRegistrationNumber: string | null;
  invoiceItems: {
    lineNumber: number;
    name: string;
    quantity: number;
    price: number;
  }[];
}
