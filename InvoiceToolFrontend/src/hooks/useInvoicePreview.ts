import { useMutation } from "@tanstack/react-query";
import { generateInvoicePreview } from "../api";

export const useInvoicePreview = () => {
  return useMutation({
    mutationFn: generateInvoicePreview,
  });
};
