import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import type { ComboBoxAsyncProps } from "./ComboBoxAsync.types";

export const ComboBoxAsync = ({
  disabled,
  label,
  value,
  onChange,
  isOpen,
  onOpen,
  onClose,
  options,
  isLoading,
  displayProp,
  className,
}: ComboBoxAsyncProps) => {
  return (
    <Autocomplete
      disabled={disabled}
      readOnly={disabled}
      className={className ?? ""}
      value={value}
      onChange={onChange}
      open={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      disableClearable
      isOptionEqualToValue={(option, value) => option.id === value.id}
      getOptionLabel={(option) => {
        const displayLabel = option[displayProp];
        return displayLabel == null ? "" : String(displayLabel);
      }}
      filterOptions={(options) => options}
      options={options ?? []}
      loading={isLoading}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder="Select a customer"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <>
                  {isOpen && isLoading ? (
                    <CircularProgress color="inherit" size={20} />
                  ) : null}
                  {!disabled && params.slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  );
};
