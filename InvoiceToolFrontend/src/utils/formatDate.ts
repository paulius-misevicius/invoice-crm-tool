import { format, parseISO, isValid } from "date-fns";
import { lt } from "date-fns/locale";

export const formatDate = (date: string) => {
  const parsedDate = parseISO(date);

  if (!isValid(parsedDate)) {
    return date;
  }

  return format(parsedDate, "P", { locale: lt });
};
