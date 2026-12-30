import { createContext } from "react";
import type { SnackbarContextProps } from "./SnackbarProvider.types";

export const SnackbarContext = createContext<SnackbarContextProps | null>(null);
