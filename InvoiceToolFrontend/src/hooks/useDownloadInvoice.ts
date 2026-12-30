import { useMutation } from "@tanstack/react-query";
import { downloadInvoice } from "../api";
import { handleDownload } from "../utils";

export const useDownloadInvoice = (fileName: string) => {
  return useMutation({
    mutationFn: downloadInvoice,
    onSuccess: (blob) => handleDownload(blob, fileName),
  });
};
