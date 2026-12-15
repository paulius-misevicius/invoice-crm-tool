export const isValidNumber = (
  value: string,
  minValue: number,
  maxValue: number,
) => {
  if (typeof value === "string" && value.trim() === "") {
    return false;
  }

  const numericValue = Number(value);

  const isSafe = Number.isSafeInteger(numericValue);
  const isAllowed = numericValue >= minValue && numericValue <= maxValue;

  return isSafe && isAllowed;
};
