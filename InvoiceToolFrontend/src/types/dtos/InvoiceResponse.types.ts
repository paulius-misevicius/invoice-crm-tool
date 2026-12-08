export interface InvoiceResponse {
  id: number;
  invoiceSeries: string;
  invoiceNumber: number;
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
}
