import { Outlet, useMatch, useParams } from "react-router";
import { InvoiceInfoContext } from "./InvoiceInfoContext";
import { isValidNumber } from "../../utils";
import { useCustomContext, useGetInvoice } from "../../hooks";
import { SellerInfoContext } from "../SellerInfoShell";
import { ROUTES } from "../../constants";
import { useGetDefaultInvoice } from "../../hooks/useGetDefaultInvoice";

export const InvoiceInfoShell = () => {
  const { invoiceId } = useParams();
  const isNewInvoice = useMatch(ROUTES.NEW_INVOICE.PATTERN);
  const seller = useCustomContext(SellerInfoContext);

  if (
    !isNewInvoice &&
    (!invoiceId || !isValidNumber(invoiceId, 1, Number.MAX_SAFE_INTEGER))
  ) {
    return <h1>Invalid invoice ID</h1>;
  }

  const defaultInvoice = useGetDefaultInvoice(seller.id, {
    enabled: !!isNewInvoice,
  });

  const invoice = useGetInvoice(invoiceId ?? "", {
    enabled: !isNewInvoice && !!invoiceId,
  });

  const { data, isError, isPending, dataUpdatedAt } = isNewInvoice
    ? defaultInvoice
    : invoice;

  if (isError || isPending || !data) {
    return <h1>...</h1>;
  }

  return (
    <InvoiceInfoContext.Provider
      value={
        isNewInvoice
          ? { data: defaultInvoice.data!, isNewInvoice: true }
          : { data: invoice.data!, isNewInvoice: false }
      }
    >
      <Outlet key={dataUpdatedAt} />
    </InvoiceInfoContext.Provider>
  );
};
