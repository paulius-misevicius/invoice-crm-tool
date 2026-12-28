import type {
  DateValidationError,
  PickerChangeHandlerContext,
} from "@mui/x-date-pickers";
import type { PickerValue } from "@mui/x-date-pickers/internals";

export interface DateInputProps {
  disabled?: boolean;
  label: string;
  value: string | undefined;
  onChange: (
    value: PickerValue,
    context: PickerChangeHandlerContext<DateValidationError>,
  ) => void;
  min?: string;
  max?: string;
}
