import type { CSSProperties, ReactNode } from "react";

export interface ListProps {
  labels: string[];
  children: ReactNode;
  isSelected: boolean;
  handleSelectAll: () => void;
  style: CSSProperties;
}
export interface ListRowProps {
  id: number;
  children: ReactNode;
  isSelected: boolean;
  isSelectMode: boolean;
  handleSelect: (id: number) => void;
  to: string;
  style: CSSProperties;
}
