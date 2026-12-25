import { useState } from "react";
import { ComboBoxAsync } from "../ComboBoxAsync";
import styles from "./InvoiceFields.module.css";
import type { InvoiceFieldsProps } from "./InvoiceFields.types";
import {
  useCustomContext,
  useGetSellerCustomers,
  useGetSellerInvoiceSeries,
} from "../../hooks";
import { SellerInfoContext } from "../../shells";

export const InvoiceFields = ({ invoice }: InvoiceFieldsProps) => {
  const seller = useCustomContext(SellerInfoContext);
  const [values, setValues] = useState(invoice);

  const [isCustomerBoxOpen, setIsCustomerBoxOpen] = useState(false);
  const [isInvoiceSeriesBoxOpen, setIsInvoiceSeriesBoxOpen] = useState(false);

  const { data: customers, isPending: areCustomersPending } =
    useGetSellerCustomers(seller.id, {
      enabled: isCustomerBoxOpen,
    });
  const { data: invoiceSeries, isPending: areInvoiceSeriesPending } =
    useGetSellerInvoiceSeries(seller.id, {
      enabled: isInvoiceSeriesBoxOpen,
    });

  const customerDisplay = {
    id: values.customerId,
    name: values.customerName,
    address: values.customerAddress,
    vatNumber: values.customerVATNumber,
    registrationNumber: values.customerRegistrationNumber,
  };
  const invoiceSeriesDisplay = {
    id: values.seriesName,
    name: values.seriesName,
  };

  return (
    <section className={styles.invoiceFields}>
      <div className={styles.manualInput}>
        <label htmlFor="seller">Seller:</label>
        <input id="seller" value={values.sellerName} disabled />
      </div>
      <ComboBoxAsync
        value={customerDisplay}
        onChange={(_, newValue) => {
          setValues((prev) => ({
            ...prev,
            customerId: newValue.id,
            customerName: newValue.name,
            customerAddress: newValue.address,
            customerRegistrationNumber: newValue.registrationNumber,
            customerVATNumber: newValue.vatNumber,
          }));
        }}
        label="Customers"
        isOpen={isCustomerBoxOpen}
        onOpen={() => setIsCustomerBoxOpen(true)}
        onClose={() => setIsCustomerBoxOpen(false)}
        isLoading={areCustomersPending}
        options={customers}
        displayProp="name"
      />
      <ComboBoxAsync
        value={invoiceSeriesDisplay}
        onChange={(_, newValue) => {
          setValues((prev) => ({
            ...prev,
            seriesName: newValue.name,
          }));
        }}
        label="Invoice series"
        isOpen={isInvoiceSeriesBoxOpen}
        onOpen={() => setIsInvoiceSeriesBoxOpen(true)}
        onClose={() => setIsInvoiceSeriesBoxOpen(false)}
        isLoading={areInvoiceSeriesPending}
        options={invoiceSeries}
        displayProp="name"
      />
      <div className={styles.manualInput}>
        <label htmlFor="invoice-number">Invoice number:</label>
        <input id="invoice-number" value={values.invoiceNumber} disabled />
      </div>
    </section>
  );
};
