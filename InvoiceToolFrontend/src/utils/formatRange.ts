import { formatAmount } from "./formatAmount";
import { formatDate } from "./formatDate";

export const formatRange = (
  type: "amount" | "date",
  from: string | null,
  to: string | null,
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

  const formatValues = (value: string) => {
    switch (type) {
      case "amount":
        return formatAmount({ amount: value, includeSymbol: true });
      case "date":
        return formatDate(value);
    }
  };

  if (from && to) return `${formatValues(from)} – ${formatValues(to)}`;
  if (from) return `${fromWord} ${formatValues(from)}`;
  if (to) return `${toWord} ${formatValues(to)}`;

  return "";
};
