export const formatRange = (
  type: "amount" | "date",
  from: string | null,
  to: string | null,
  formatter = (value: string) => value,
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

  if (from && to) return `${formatter(from)} - ${formatter(to)}`;
  if (from) return `${fromWord} ${formatter(from)}`;
  if (to) return `${toWord} ${formatter(to)}`;

  return "";
};
