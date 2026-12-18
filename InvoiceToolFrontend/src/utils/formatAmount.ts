export const formatAmount = (
  amount: number | string,
  hasSymbol: boolean = true,
) => {
  const asNumber = typeof amount === "string" ? Number(amount) : amount;

  const formatter = new Intl.NumberFormat("lt-LT", {
    style: hasSymbol ? "currency" : "decimal",
    ...(hasSymbol ? { currency: "EUR", currencyDisplay: "code" } : {}),
    maximumFractionDigits: 0,
  });
  return formatter.format(asNumber);
};
