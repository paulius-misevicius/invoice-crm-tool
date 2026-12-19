import type { ChangeEvent } from "react";

export interface CurrencyInputProps {
  id: string;
  label: string;
  value: string | string[];
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
