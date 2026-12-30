import type { Dispatch, SetStateAction } from "react";
import type { InvoiceDefaultResponse, InvoiceResponse } from "../../types";

export interface InvoiceFieldsProps {
  isEditing: boolean;
  values: InvoiceResponse | InvoiceDefaultResponse;
  setValues: Dispatch<SetStateAction<InvoiceResponse | InvoiceDefaultResponse>>;
}
