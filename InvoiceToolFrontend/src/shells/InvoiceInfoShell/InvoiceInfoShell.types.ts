import type { InvoiceDefaultResponse, InvoiceResponse } from "../../types";

export type InvoiceInfoContextProps =
  | {
      isNewInvoice: true;
      data: InvoiceDefaultResponse;
    }
  | {
      isNewInvoice: false;
      data: InvoiceResponse;
    };
