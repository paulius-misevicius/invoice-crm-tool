import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import type { ComboBoxAsyncProps } from "./ComboBoxAsync.types";
import styles from "./ComboBoxAsync.module.css";

export const ComboBoxAsync = ({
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
      className={`${styles.comboBox} ${className ?? ""}`}
      value={value}
      onChange={onChange}
      open={isOpen}
      onOpen={onOpen}
      onClose={onClose}
      disableClearable
      isOptionEqualToValue={(option, value) => option.id === value.id}
      getOptionLabel={(option) => String(option[displayProp])}
      filterOptions={(options) => options}
      options={options ?? []}
      loading={isLoading}
      renderInput={(params) => (
        <label>
          {label}
          <TextField
            {...params}
            slotProps={{
              ...params.slotProps,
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
        </label>
      )}
    />
  );
};
