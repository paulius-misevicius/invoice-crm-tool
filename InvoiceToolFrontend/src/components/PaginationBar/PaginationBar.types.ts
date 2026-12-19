import type { FocusEvent } from "react";

export interface PaginationBarProps {
  totalPages: number;
}

export interface NumberInputProps {
  initialValue: number;
  onBlur: (e: FocusEvent<HTMLInputElement>) => void;
  min: number;
  max: number;
}
