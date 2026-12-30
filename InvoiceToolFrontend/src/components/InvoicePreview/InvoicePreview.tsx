import { useEffect, useState } from "react";
import { useInvoicePreview } from "../../hooks";
import type { InvoicePreviewRequest } from "../../types";
import type { InvoicePreviewProps } from "./InvoicePreview.types";
import styles from "./InvoicePreview.module.css";
import CircularProgress from "@mui/material/CircularProgress";

export const InvoicePreview = ({ values }: InvoicePreviewProps) => {
  const { mutate, isPending, isError } = useInvoicePreview();

  const [pdfUrl, setPdfUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const valuesKey = JSON.stringify(values);

  const handlePreview = (invoice: InvoicePreviewRequest) => {
    mutate(invoice, {
      onSuccess: (blob) => {
        setPdfUrl(URL.createObjectURL(blob));
        setIsLoading(false);
      },
    });
  };

  useEffect(() => {
    setIsLoading(true);

    const intervalId = setTimeout(() => {
      handlePreview(values);
    }, 400);

    return () => clearTimeout(intervalId);
  }, [valuesKey]);

  useEffect(() => {
    return () => {
      if (pdfUrl) {
        URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  return (
    <div className={styles.preview}>
      {pdfUrl && (
        <iframe
          className={styles.frame}
          src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=fit`}
          title="Invoice preview"
        />
      )}
      {(isPending || isLoading) && (
        <div className={styles.loader}>
          {isError ? (
            <p role="alert">Preview unavailable</p>
          ) : (
            <CircularProgress className={styles.spinner} />
          )}
        </div>
      )}
    </div>
  );
};
