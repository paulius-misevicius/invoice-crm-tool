import { useState } from "react";
import { ComboBoxAsync } from "../ComboBoxAsync";
import styles from "./InvoiceFields.module.css";
import type { InvoiceFieldsProps } from "./InvoiceFields.types";
import { useCustomContext, useGetSellerCustomers } from "../../hooks";
import { SellerInfoContext } from "../../shells";

export const InvoiceFields = ({ invoiceData }: InvoiceFieldsProps) => {
  const seller = useCustomContext(SellerInfoContext);

  const [values, setValues] = useState(invoiceData);
  const [isComboBoxOpen, setIsComboBoxOpen] = useState(false);

  const { data: customers, isPending } = useGetSellerCustomers(seller.id, {
    enabled: isComboBoxOpen,
  });
  console.log(values);
  return (
    <section className={styles.invoiceFields}>
      <div className={styles.seller}>
        <label htmlFor="seller">Seller:</label>
        <input id="seller" value={values.sellerName} disabled />
      </div>
      <ComboBoxAsync
        value={values.customerId}
        onChange={(_, newValue) =>
          setValues((prev) => ({ ...prev, customerId: newValue }))
        }
        label="Customers"
        isOpen={isComboBoxOpen}
        onOpen={() => setIsComboBoxOpen(true)}
        onClose={() => setIsComboBoxOpen(false)}
        isLoading={isPending}
        options={customers}
        displayProp="name"
      />
    </section>
  );
};
