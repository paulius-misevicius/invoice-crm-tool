import type { DateInputProps } from "./DateInput.types";

export const DateInput = ({ id, label, value, onChange }: DateInputProps) => {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="date" value={value ?? ""} onChange={onChange} />
    </>
  );
};
