import type { ReactNode } from "react";

export interface SnackbarProps {
  children: ReactNode;
}
export interface SnackProps {
  message: string;
  type: "success" | "error";
}
export type SnackbarContextProps = ({ message, type }: SnackProps) => void;
