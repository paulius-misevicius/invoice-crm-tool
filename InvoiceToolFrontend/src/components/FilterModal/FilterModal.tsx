import { useState } from "react";
import { Modal } from "../Modal";
import type { FilterModalProps } from "./FilterModal.types";
import { useCustomContext, useGetSellerInvoiceSeries } from "../../hooks";
import { CheckboxSelect } from "../Inputs/CheckboxSelect";
import styles from "./FilterModal.module.css";
import { PARAM_RULES } from "../../constants";
import { QueryParamsContext, SellerInfoContext } from "../../shells";
import { CurrencyInput, DateInput } from "../Inputs";
import { format } from "date-fns";
import { lt } from "date-fns/locale";

export const FilterModal = ({
  isModalOpen,
  setIsModalOpen,
}: FilterModalProps) => {
  const { SERIES, DATE_FROM, DATE_TO, MIN_AMOUNT, MAX_AMOUNT } = PARAM_RULES;
  const { queryParams, updateQueryParams } =
    useCustomContext(QueryParamsContext);
  const seller = useCustomContext(SellerInfoContext);

  const [filters, setFilters] = useState(queryParams);
  const [isSeriesBoxOpen, setIsSeriesBoxOpen] = useState(false);

  const { data: invoiceSeries, isPending: areInvoiceSeriesPending } =
    useGetSellerInvoiceSeries(seller.id, {
      enabled: isSeriesBoxOpen,
    });

  const onSubmit = () => {
    updateQueryParams(filters);
    setIsModalOpen(false);
  };

  return (
    <Modal
      onSubmit={onSubmit}
      isOpen={isModalOpen}
      setIsOpen={setIsModalOpen}
      title="Filter results"
      submitText="Apply filters"
    >
      <div className={styles.modalContent}>
        <CheckboxSelect
          options={invoiceSeries?.map((s) => s.name)}
          isOpen={isSeriesBoxOpen}
          onOpen={() => setIsSeriesBoxOpen(true)}
          onClose={() => setIsSeriesBoxOpen(false)}
          isLoading={areInvoiceSeriesPending}
          value={filters[SERIES.NAME]}
          onChange={(_, newValue) => {
            setFilters((prev) => ({ ...prev, [SERIES.NAME]: newValue }));
          }}
          label="Series"
        />
        <div className={styles.rangeInputGroup}>
          <DateInput
            label="Date from"
            max={filters[DATE_TO.NAME]}
            onChange={(v, context) => {
              if (!v || context.validationError) return;

              setFilters((prev) => ({
                ...prev,
                [DATE_FROM.NAME]: format(v, "P", { locale: lt }),
              }));
            }}
            value={filters[DATE_FROM.NAME]}
          />
          <span>–</span>
          <DateInput
            label="Date to"
            min={filters[DATE_FROM.NAME]}
            onChange={(v, context) => {
              if (!v || context.validationError) return;

              setFilters((prev) => ({
                ...prev,
                [DATE_TO.NAME]: format(v, "P", { locale: lt }),
              }));
            }}
            value={filters[DATE_TO.NAME]}
          />
        </div>
        <div className={styles.rangeInputGroup}>
          <CurrencyInput
            max={
              Number.isInteger(Number(filters[MAX_AMOUNT.NAME]))
                ? Number(filters[MAX_AMOUNT.NAME])
                : undefined
            }
            label="Min amount"
            value={
              Number.isInteger(Number(filters[MIN_AMOUNT.NAME]))
                ? Number(filters[MIN_AMOUNT.NAME])
                : null
            }
            onValueChange={(v) => {
              if (!v) return;
              setFilters((prev) => ({ ...prev, [MIN_AMOUNT.NAME]: String(v) }));
            }}
          />
          <span>–</span>
          <CurrencyInput
            min={
              Number.isInteger(Number(filters[MIN_AMOUNT.NAME]))
                ? Number(filters[MIN_AMOUNT.NAME])
                : undefined
            }
            label="Max amount"
            value={
              Number.isInteger(Number(filters[MAX_AMOUNT.NAME]))
                ? Number(filters[MAX_AMOUNT.NAME])
                : null
            }
            onValueChange={(v) => {
              if (!v) return;
              setFilters((prev) => ({ ...prev, [MAX_AMOUNT.NAME]: String(v) }));
            }}
          />
        </div>
      </div>
    </Modal>
  );
};
