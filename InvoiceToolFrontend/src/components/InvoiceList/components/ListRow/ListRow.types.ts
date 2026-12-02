import type { ReactNode } from "react";

export interface ListRowProps {
  id: number;
  children: ReactNode;
  isSelected: boolean;
  isSelectMode: boolean;
  handleSelect: (id: number) => void;
  to: string;
  className?: string;
}
