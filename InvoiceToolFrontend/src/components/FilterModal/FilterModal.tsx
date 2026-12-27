import { useState } from "react";
import { Modal } from "../Modal";
import type { FilterModalProps } from "./FilterModal.types";
import { useCustomContext } from "../../hooks";
import { CheckboxSelect } from "../Inputs/CheckboxSelect";
import styles from "./FilterModal.module.css";
import { PARAM_RULES } from "../../constants";
import { CurrencyInput } from "../CurrencyInput";
import { QueryParamsContext } from "../../shells";
import { DateInput } from "../Inputs";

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
          {/* <DateInput
            id="date-from"
            label="Date from:"
            value={filters[DATE_FROM.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [DATE_FROM.NAME]: e.target.value,
              }))
            }
          /> */}
          <span>–</span>
          {/* <DateInput
            id="date-to"
            label="Date to:"
            value={filters[DATE_TO.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [DATE_TO.NAME]: e.target.value,
              }))
            }
          /> */}
        </div>
        <div className={styles.rangeInputGroup}>
          <CurrencyInput
            id="min-amount"
            label="Min amount:"
            value={filters[MIN_AMOUNT.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [MIN_AMOUNT.NAME]: e.target.value,
              }))
            }
          />
          <span>–</span>
          <CurrencyInput
            id="max-amount"
            label="Max amount:"
            value={filters[MAX_AMOUNT.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [MAX_AMOUNT.NAME]: e.target.value,
              }))
            }
          />
        </div>
      </div>
    </Modal>
  );
};
