import { useEffect, useState } from "react";
import { useInvoicePreview } from "../../hooks";
import type { InvoicePreviewRequest } from "../../types";

export const InvoicePreview = () => {
  const { mutate, data: pdfBlob, isPending } = useInvoicePreview();

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handlePreview = (invoice: InvoicePreviewRequest) => {
    mutate(invoice, {
      onSuccess: (blob) => {
        setPdfUrl(URL.createObjectURL(blob));
      },
    });
  };

  useEffect(() => {
    if (!pdfUrl) {
      handlePreview({
        seriesName: "LT",
        invoiceNumber: 1,
        issuedOn: "2026-12-28T17:55:09.750Z",
        sellerName: "Paulius Misevičius",
        sellerAddress: "Seniavos pl. 2",
        sellerVATNumber: "",
        sellerRegistrationNumber: "Nr. 1344803",
        customerName: "Paulius Misevičius",
        customerAddress: "",
        customerVATNumber: "",
        customerRegistrationNumber: "",
        invoiceItems: [
          {
            lineNumber: 1,
            quantity: 1,
            name: "Tatuiruotė",
            price: 200,
          },
        ],
      });
    }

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
