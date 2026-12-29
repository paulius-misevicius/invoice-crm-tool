import { useEffect, useState } from "react";
import { useInvoicePreview } from "../../hooks";
import type { InvoicePreviewRequest } from "../../types";
import type { InvoicePreviewProps } from "./InvoicePreview.types";

export const InvoicePreview = ({ values }: InvoicePreviewProps) => {
  const { mutate, isPending } = useInvoicePreview();

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handlePreview = (invoice: InvoicePreviewRequest) => {
    mutate(invoice, {
      onSuccess: (blob) => {
        setPdfUrl(URL.createObjectURL(blob));
      },
    });
  };

  useEffect(() => {
    const intervalId = setTimeout(() => handlePreview(values), 500);

    return () => clearTimeout(intervalId);
  }, [values]);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  if (isPending || !pdfUrl) return;

  return (
    <iframe
      src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=fit`}
      title="Invoice preview"
      height="100%"
      width="100%"
      style={{
        border: "none",
      }}
    />
  );
};
