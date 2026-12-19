export const isValidNumber = (
  value: string | number,
  minValue: string | number,
  maxValue: string | number,
) => {
  if (typeof value === "string" && value.trim() === "") {
    return false;
  }

  const numericValue = Number(value);
  const numericMinValue = Number(minValue);
  const numericMaxValue = Number(maxValue);

  const isSafe = Number.isSafeInteger(numericValue);
  const isAllowed =
    numericValue >= numericMinValue && numericValue <= numericMaxValue;

  return isSafe && isAllowed;
};
