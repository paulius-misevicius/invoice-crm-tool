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
import { DateInput } from "../DateInput";
import { formatAmount, formatDate } from "../../utils";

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
      <div className={styles.generalFields}>
        <ComboBoxAsync
          label="Series"
          value={invoiceSeriesDisplay}
          onChange={(_, newValue) => {
            setValues((prev) => ({
              ...prev,
              seriesName: newValue.name,
            }));
          }}
          isOpen={isInvoiceSeriesBoxOpen}
          onOpen={() => setIsInvoiceSeriesBoxOpen(true)}
          onClose={() => setIsInvoiceSeriesBoxOpen(false)}
          isLoading={areInvoiceSeriesPending}
          options={invoiceSeries}
          displayProp="name"
        />
        <div className={styles.stack}>
          <label>Nr.</label>
          <input id="invoice-number" value={values.invoiceNumber} />
        </div>
        <div className={styles.stack}>
          <DateInput
            id="invoice-date"
            label="Date"
            value={formatDate(values.issuedOn)}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, issuedOn: e.target.value }))
            }
          />
        </div>
      </div>
      <ComboBoxAsync
        label="Customer"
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
        isOpen={isCustomerBoxOpen}
        onOpen={() => setIsCustomerBoxOpen(true)}
        onClose={() => setIsCustomerBoxOpen(false)}
        isLoading={areCustomersPending}
        options={customers}
        displayProp="name"
      />
      <div className={styles.itemFields}>
        {[
          ...values.invoiceItems.sort((a, b) => a.lineNumber - b.lineNumber),
        ].map(({ id, name, quantity, price }) => (
          <div className={styles.invoiceItem} key={id}>
            <div className={styles.stack}>
              <label htmlFor={`item-${id}-quantity`}>Qty.</label>
              <input
                id={`item-${id}-quantity`}
                defaultValue={quantity}
                type="number"
              />
            </div>
            <div className={styles.stack}>
              <label htmlFor={`item-${id}-name`}>Name</label>
              <input id={`item-${id}-name`} defaultValue={name} />
            </div>
            <div className={styles.stack}>
              <label htmlFor={`item-${id}-price`}>Price</label>
              <input
                id={`item-${id}-price`}
                defaultValue={formatAmount({
                  amount: price,
                  includeDecimals: true,
                })}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
