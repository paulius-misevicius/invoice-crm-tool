import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import type { CheckboxSelectProps } from "./CheckboxSelect.types";
import { CircularProgress } from "@mui/material";

export const CheckboxSelect = ({
  options,
  value,
  onChange,
  label,
  placeholder,
  isOpen,
  isLoading,
  onOpen,
  onClose,
}: CheckboxSelectProps) => {
  let finalValue: string[];
  if (Array.isArray(value)) {
    finalValue = value;
  } else if (typeof value === "string") {
    finalValue = [value];
  } else {
    finalValue = [];
  }

  return (
    <Autocomplete
      multiple
      disablePortal
      onOpen={onOpen}
      onClose={onClose}
      open={isOpen}
      value={finalValue}
      onChange={onChange}
      options={options ?? []}
      disableCloseOnSelect
      loading={isLoading}
      getOptionLabel={(option) => option}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        const SelectionIcon = selected
          ? CheckBoxIcon
          : CheckBoxOutlineBlankIcon;

        return (
          <li key={key} {...optionProps}>
            <SelectionIcon
              fontSize="small"
              style={{ marginRight: 8, padding: 9, boxSizing: "content-box" }}
            />
            {option}
          </li>
        );
      }}
      slotProps={{
        chip: {
          "aria-description": "Press Backspace or Delete to remove",
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              "aria-description":
                finalValue.length > 0
                  ? `${finalValue.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                  : undefined,
            },
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <>
                  {isOpen && isLoading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  );
};
