interface FormatAmountProps {
  amount: number | string;
  includeSymbol?: boolean;
  includeDecimals?: boolean;
}

export const formatAmount = ({
  amount,
  includeSymbol,
  includeDecimals,
}: FormatAmountProps) => {
  const asNumber = typeof amount === "string" ? Number(amount) : amount;

  const formatter = new Intl.NumberFormat("lt-LT", {
    style: includeSymbol ? "currency" : "decimal",
    ...(includeSymbol ? { currency: "EUR", currencyDisplay: "code" } : {}),
    ...(includeDecimals
      ? { maximumFractionDigits: 2, minimumFractionDigits: 2 }
      : { maximumFractionDigits: 0 }),
  });
  return formatter.format(asNumber);
};
