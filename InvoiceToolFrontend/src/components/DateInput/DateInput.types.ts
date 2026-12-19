import type { ChangeEvent } from "react";

export interface DateInputProps {
  id: string;
  label: string;
  value: string | string[];
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}
