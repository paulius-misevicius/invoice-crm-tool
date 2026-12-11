import type { ReactNode } from "react";

export interface InvoiceRowProps {
  id: number;
  children: ReactNode;
  isSelected: boolean;
  isSelectMode: boolean;
  handleSelect: (id: number) => void;
  to: string;
  className?: string;
}
export interface LabelRowProps {
  children: ReactNode;
  isSelected: boolean;
  handleSelectAll: () => void;
  className?: string;
}
