import { useMutation } from "@tanstack/react-query";
import { createInvoice } from "../api";

export const useCreateInvoice = () => {
  return useMutation({
    mutationFn: createInvoice,
  });
};
