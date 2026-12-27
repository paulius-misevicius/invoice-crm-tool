import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { lt } from "date-fns/locale";
import type { DateInputProps } from "./DateInput.types";

export const DateInput = ({ label, value, onChange }: DateInputProps) => {
  return (
    <LocalizationProvider adapterLocale={lt} dateAdapter={AdapterDateFns}>
      <DatePicker
        onChange={onChange}
        value={value ? new Date(value) : null}
        label={label}
        sx={{
          width: "100%",
        }}
      />
    </LocalizationProvider>
  );
};
