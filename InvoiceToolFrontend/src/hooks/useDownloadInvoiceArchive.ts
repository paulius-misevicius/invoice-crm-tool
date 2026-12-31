import { useMutation } from "@tanstack/react-query";
import { downloadInvoiceArchive } from "../api";
import { handleDownload } from "../utils";

export const useDownloadInvoiceArchive = () => {
  return useMutation({
    mutationFn: downloadInvoiceArchive,
    onSuccess: (blob) => handleDownload(blob, "invoices.zip"),
  });
};
