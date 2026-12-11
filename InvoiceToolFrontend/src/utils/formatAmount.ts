export const formatAmount = (amount: number) => {
  const formatter = new Intl.NumberFormat("lt-LT", {
    style: "currency",
    currency: "EUR",
    currencyDisplay: "code",
  });
  return formatter.format(amount);
};
