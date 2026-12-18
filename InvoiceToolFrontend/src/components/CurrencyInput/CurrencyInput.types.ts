import type { ChangeEvent } from "react";

export interface CurrencyInputProps {
  id: string;
  label: string;
  value: string | null;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
