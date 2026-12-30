import { Outlet, useParams } from "react-router";
import { InvoiceInfoContext } from "./InvoiceInfoContext";
import { isValidNumber } from "../../utils";
import { useGetInvoice } from "../../hooks";

export const InvoiceInfoShell = () => {
  const { invoiceId } = useParams();

  if (!invoiceId || !isValidNumber(invoiceId, 1, Number.MAX_SAFE_INTEGER)) {
    return <h1>Invalid invoice ID</h1>;
  }

  const { data, isError, isPending, dataUpdatedAt } = useGetInvoice(invoiceId);

  if (isError || isPending || !data) {
    return <h1>...</h1>;
  }

  return (
    <InvoiceInfoContext.Provider value={data}>
      <Outlet key={dataUpdatedAt} />
    </InvoiceInfoContext.Provider>
  );
};
