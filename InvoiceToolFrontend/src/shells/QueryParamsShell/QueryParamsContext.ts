import { createContext } from "react";
import type { QueryParamsContextProps } from "./QueryParamsShell.types";

export const QueryParamsContext = createContext<QueryParamsContextProps | null>(
  null,
);
