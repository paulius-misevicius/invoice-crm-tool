import type { SyntheticEvent } from "react";

export interface CheckboxSelectProps {
  options: string[];
  value: string[];
  onChange: (_: SyntheticEvent<Element, Event>, newValue: string[]) => void;
  label: string;
  placeholder?: string;
}
