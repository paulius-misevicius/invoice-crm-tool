import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { lt } from "date-fns/locale";
import type { DateInputProps } from "./DateInput.types";

export const DateInput = ({
  disabled,
  label,
  value,
  onChange,
  min,
  max,
}: DateInputProps) => {
  return (
    <LocalizationProvider adapterLocale={lt} dateAdapter={AdapterDateFns}>
      <DatePicker
        disabled={disabled}
        minDate={min ? new Date(min) : undefined}
        maxDate={max ? new Date(max) : undefined}
        onChange={onChange}
        value={value ? new Date(value) : null}
        label={label}
        sx={{
          width: "100%",
        }}
        slotProps={{
          popper: {
            disablePortal: true,
          },
        }}
      />
    </LocalizationProvider>
  );
};
