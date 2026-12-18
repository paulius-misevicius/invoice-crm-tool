export const formatRange = (
  type: "amount" | "date",
  from: string | null,
  to: string | null,
  formatter = ({ amount }: { amount: string; includeSymbol: boolean }) =>
    amount,
) => {
  let fromWord = "";
  let toWord = "";

  switch (type) {
    case "amount":
      fromWord = "From";
      toWord = "Up to";
      break;
    case "date":
      fromWord = "From";
      toWord = "Until";
      break;
  }

  const formatAmount = (value: string) => {
    return formatter({ amount: value, includeSymbol: true });
  };

  if (from && to) return `${formatAmount(from)} – ${formatAmount(to)}`;
  if (from) return `${fromWord} ${formatAmount(from)}`;
  if (to) return `${toWord} ${formatAmount(to)}`;

  return "";
};
