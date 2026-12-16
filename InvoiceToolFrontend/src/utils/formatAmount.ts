export const formatAmount = (amount: number | string) => {
  const asNumber = typeof amount === "string" ? Number(amount) : amount;

  const formatter = new Intl.NumberFormat("lt-LT", {
    style: "currency",
    currency: "EUR",
    currencyDisplay: "code",
  });
  return formatter.format(asNumber);
};
