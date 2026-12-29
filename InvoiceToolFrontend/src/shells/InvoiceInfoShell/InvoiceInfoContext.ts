import { createContext } from "react";
import type { InvoiceInfoContextProps } from "./InvoiceInfoShell.types";

export const InvoiceInfoContext = createContext<InvoiceInfoContextProps | null>(
  null,
);
