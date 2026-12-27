import type { AutocompleteCloseReason } from "@mui/material";
import type { SyntheticEvent } from "react";

export interface CheckboxSelectProps {
  options: string[] | undefined;
  value: string | string[] | undefined;
  onChange: (_: SyntheticEvent<Element, Event>, newValue: string[]) => void;
  label: string;
  placeholder?: string;
  isOpen: boolean;
  isLoading: boolean;
  onOpen: (event: SyntheticEvent<Element, Event>) => void;
  onClose: (
    event: SyntheticEvent<Element, Event>,
    reason: AutocompleteCloseReason,
  ) => void;
}
