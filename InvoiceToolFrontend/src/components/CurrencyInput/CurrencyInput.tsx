import type { CurrencyInputProps } from "./CurrencyInput.types";

export const CurrencyInput = ({
  id,
  label,
  value,
  onChange,
}: CurrencyInputProps) => {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        placeholder="0,00"
        value={value ?? ""}
        onChange={onChange}
      />
    </>
  );
};
