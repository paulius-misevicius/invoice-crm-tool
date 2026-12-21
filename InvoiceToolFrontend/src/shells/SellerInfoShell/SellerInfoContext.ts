import { createContext } from "react";
import type { SellerInfoContextProps } from "./SellerInfoShell.types";

export const SellerInfoContext = createContext<SellerInfoContextProps | null>(
  null,
);
