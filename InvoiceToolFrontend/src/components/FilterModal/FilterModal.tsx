import { useState } from "react";
import { Modal } from "../Modal";
import type { FilterModalProps } from "./FilterModal.types";
import { useCustomContext } from "../../hooks";
import { CheckboxSelect } from "../Inputs/CheckboxSelect";
import styles from "./FilterModal.module.css";
import { PARAM_RULES } from "../../constants";
import { QueryParamsContext } from "../../shells";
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

  const [filters, setFilters] = useState(queryParams);

  const SERIES_OPTIONS = ["LT", "EN"];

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
          options={SERIES_OPTIONS}
          value={filters[SERIES.NAME]}
          onChange={(_, newValue) => {
            setFilters((prev) => ({ ...prev, [SERIES.NAME]: newValue }));
          }}
          label="Series"
        />
        <div className={styles.rangeInputGroup}>
          <DateInput
            label="Date from"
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
