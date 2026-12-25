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

  const { data: customers, isPending: areCustomersPending } =
    useGetSellerCustomers(seller.id, {
      enabled: isCustomerBoxOpen,
    });

  const customerDisplay = {
    id: values.customerId,
    name: values.customerName,
    address: values.customerAddress,
    vatNumber: values.customerVATNumber,
    registrationNumber: values.customerRegistrationNumber,
  };
  return (
    <section className={styles.invoiceFields}>
      <div className={styles.seller}>
        <label htmlFor="seller">Seller:</label>
        <input id="seller" value={invoice.sellerName} disabled />
      </div>
      <ComboBoxAsync
        value={customerDisplay}
        onChange={(_, newValue) => {
          console.log(newValue);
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
        options={customers ?? [customerDisplay]}
        displayProp="name"
      />
    </section>
  );
};
