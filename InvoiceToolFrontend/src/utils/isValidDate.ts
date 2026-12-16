import { isMatch } from "date-fns";
import { lt } from "date-fns/locale";

export const isValidDate = (date: string) =>
  isMatch(date, "yyyy-MM-dd", { locale: lt });
