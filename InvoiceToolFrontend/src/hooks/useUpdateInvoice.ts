import { useMutation } from "@tanstack/react-query";
import { updateInvoice } from "../api";

export const useUpdateInvoice = () => {
  return useMutation({
    mutationFn: updateInvoice,
  });
};
