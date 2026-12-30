import { useState } from "react";
import { ComboBoxAsync } from "../Inputs/ComboBoxAsync";
import styles from "./InvoiceFields.module.css";
import type { InvoiceFieldsProps } from "./InvoiceFields.types";
import {
  useCustomContext,
  useGetSellerCustomers,
  useGetSellerInvoiceSeries,
  useGetSellerItems,
} from "../../hooks";
import { InvoiceInfoContext, SellerInfoContext } from "../../shells";
import ClearIcon from "@mui/icons-material/Clear";
import { CurrencyInput, DateInput, NumberInput } from "../Inputs";
import { useGetDefaultSellerItem } from "../../hooks/useGetDefaultSellerItem";
import type { PickerValue } from "@mui/x-date-pickers/internals";
import type {
  DateValidationError,
  PickerChangeHandlerContext,
} from "@mui/x-date-pickers";
import AddIcon from "@mui/icons-material/Add";

export const InvoiceFields = ({
  isEditing,
  values,
  setValues,
}: InvoiceFieldsProps) => {
  const seller = useCustomContext(SellerInfoContext);
  const { isNewInvoice } = useCustomContext(InvoiceInfoContext);
  const sortedInvoiceItems = [
    ...values.invoiceItems.sort((a, b) => a.lineNumber - b.lineNumber),
  ];

  const [isCustomerBoxOpen, setIsCustomerBoxOpen] = useState(false);
  const [isInvoiceSeriesBoxOpen, setIsInvoiceSeriesBoxOpen] = useState(false);
  const [openSellerItemsBoxes, setOpenSellerItemsBoxes] = useState(new Set());

  const { data: customers, isPending: areCustomersPending } =
    useGetSellerCustomers(seller.id, {
      enabled: isCustomerBoxOpen,
    });
  const { data: invoiceSeries, isPending: areInvoiceSeriesPending } =
    useGetSellerInvoiceSeries(seller.id, {
      enabled: isInvoiceSeriesBoxOpen,
    });
  const { data: sellerItems, isPending: areSellerItemsPending } =
    useGetSellerItems(seller.id, {
      enabled: openSellerItemsBoxes.size > 0,
    });
  const {
    data: defaultItem,
    isPending: isDefaultItemPending,
    isError: isDefaultItemError,
  } = useGetDefaultSellerItem(seller.id);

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

  const addInvoiceItem = () => {
    setValues((prev) => {
      if (isDefaultItemPending || !defaultItem || isDefaultItemError)
        return prev;

      const nextId = prev.invoiceItems.length + 1;
      return {
        ...prev,
        invoiceItems: [
          ...prev.invoiceItems,
          {
            id: nextId,
            lineNumber: nextId,
            name: defaultItem.name,
            price: defaultItem.price,
            quantity: 1,
          },
        ],
      };
    });
  };
  const removeInvoiceItem = (id: number) => {
    setValues((prev) => ({
      ...prev,
      invoiceItems: prev.invoiceItems.filter((i) => i.id !== id),
    }));
  };
  const handleItemNumberChange = (
    value: number | null,
    id: number,
    prop: "quantity" | "price",
  ) => {
    if (!value) return;

    setValues((prev) => {
      return {
        ...prev,
        invoiceItems: prev.invoiceItems.map((i) =>
          i.id === id ? { ...i, [prop]: value } : i,
        ),
      };
    });
  };
  const handleItemNameChange = (newValue: any, id: number) => {
    setValues((prev) => {
      return {
        ...prev,
        invoiceItems: prev.invoiceItems.map((i) =>
          i.id === id ? { ...i, name: newValue.name } : i,
        ),
      };
    });
  };
  const handleDateChange = (
    v: PickerValue,
    context: PickerChangeHandlerContext<DateValidationError>,
  ) => {
    if (!v || context.validationError) return;

    setValues((prev) => ({
      ...prev,
      issuedOn: v.toISOString(),
    }));
  };
  const handleCustomerChange = (newValue: any) => {
    setValues((prev) => ({
      ...prev,
      customerId: newValue.id,
      customerName: newValue.name,
      customerAddress: newValue.address,
      customerRegistrationNumber: newValue.registrationNumber,
      customerVATNumber: newValue.vatNumber,
    }));
  };
  const handleSeriesChange = (newValue: any) => {
    setValues((prev) => ({
      ...prev,
      seriesName: newValue.name,
      invoiceNumber: newValue.nextInvoiceNumber,
    }));
  };

  return (
    <section className={styles.invoiceFields}>
      <div className={styles.generalFields}>
        <ComboBoxAsync
          disabled={!isNewInvoice}
          label="Series"
          value={invoiceSeriesDisplay}
          onChange={(_, newValue) => handleSeriesChange(newValue)}
          isOpen={isInvoiceSeriesBoxOpen}
          onOpen={() => setIsInvoiceSeriesBoxOpen(true)}
          onClose={() => setIsInvoiceSeriesBoxOpen(false)}
          isLoading={areInvoiceSeriesPending}
          options={invoiceSeries}
          displayProp="name"
        />
        <NumberInput
          value={values.invoiceNumber}
          label="Number"
          readOnly
          disabled
        />
        <DateInput
          disabled={!isEditing && !isNewInvoice}
          label="Date"
          value={values.issuedOn}
          onChange={(v, context) => handleDateChange(v, context)}
        />
      </div>
      <ComboBoxAsync
        disabled={!isEditing && !isNewInvoice}
        label="Customer"
        value={customerDisplay}
        onChange={(_, newValue) => handleCustomerChange(newValue)}
        isOpen={isCustomerBoxOpen}
        onOpen={() => setIsCustomerBoxOpen(true)}
        onClose={() => setIsCustomerBoxOpen(false)}
        isLoading={areCustomersPending}
        options={customers}
        displayProp="name"
      />
      <div className={styles.itemFields}>
        {sortedInvoiceItems.map(({ id, lineNumber, name, quantity, price }) => (
          <div className={styles.invoiceItem} key={lineNumber}>
            <span>{lineNumber}.</span>
            <NumberInput
              disabled={!isEditing && !isNewInvoice}
              label="Quantity"
              value={quantity}
              min={1}
              onValueChange={(v) => handleItemNumberChange(v, id, "quantity")}
            />
            <ComboBoxAsync
              disabled={!isEditing && !isNewInvoice}
              className={styles.comboBox}
              label="Item"
              value={{ id, name }}
              onChange={(_, newValue) => handleItemNameChange(newValue, id)}
              isOpen={openSellerItemsBoxes.has(id)}
              onOpen={() =>
                setOpenSellerItemsBoxes((prev) => {
                  const updatedIds = new Set(prev);
                  updatedIds.add(id);
                  return updatedIds;
                })
              }
              onClose={() =>
                setOpenSellerItemsBoxes((prev) => {
                  const updatedIds = new Set(prev);
                  updatedIds.delete(id);
                  return updatedIds;
                })
              }
              isLoading={areSellerItemsPending}
              options={sellerItems}
              displayProp="name"
            />
            <CurrencyInput
              disabled={!isEditing && !isNewInvoice}
              width={140}
              label="Price"
              value={price}
              onValueChange={(v) => handleItemNumberChange(v, id, "price")}
            />
            {(isEditing || isNewInvoice) &&
              lineNumber === values.invoiceItems.length &&
              lineNumber > 1 && (
                <button
                  aria-label={`Remove item ${lineNumber}`}
                  className={styles.removeItemButton}
                  onClick={() => removeInvoiceItem(id)}
                >
                  <ClearIcon />
                </button>
              )}
          </div>
        ))}
        {(isEditing || isNewInvoice) && (
          <button
            aria-label="Add invoice item"
            onClick={addInvoiceItem}
            className={styles.addItemButton}
          >
            <AddIcon />
          </button>
        )}
      </div>
    </section>
  );
};
