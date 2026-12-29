import type { Dispatch, SetStateAction } from "react";
import type { InvoiceResponse } from "../../types";

export interface InvoiceFieldsProps {
  isEditing: boolean;
  values: InvoiceResponse;
  setValues: Dispatch<SetStateAction<InvoiceResponse>>;
}
