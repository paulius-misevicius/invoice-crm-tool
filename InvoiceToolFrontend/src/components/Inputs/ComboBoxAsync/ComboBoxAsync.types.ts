import type {
  AutocompleteChangeDetails,
  AutocompleteChangeReason,
  AutocompleteCloseReason,
} from "@mui/material";
import type { SyntheticEvent } from "react";

export interface ComboBoxAsyncProps {
  disabled?: boolean;
  label: string;
  value: Record<string, string | number | null>;
  onChange:
    | ((
        event: React.SyntheticEvent<Element, Event>,
        value: any,
        reason: AutocompleteChangeReason,
        details?: AutocompleteChangeDetails<Record<string, any>> | undefined,
      ) => void)
    | undefined;
  options: Record<string, any>[] | undefined;
  isOpen: boolean;
  onOpen: (event: SyntheticEvent<Element, Event>) => void;
  onClose: (
    event: SyntheticEvent<Element, Event>,
    reason: AutocompleteCloseReason,
  ) => void;
  isLoading: boolean;
  displayProp: string;
  className?: string;
}
