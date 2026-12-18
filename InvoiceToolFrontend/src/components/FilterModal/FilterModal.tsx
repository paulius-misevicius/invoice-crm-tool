import { useEffect, useState } from "react";
import { Modal } from "../Modal";
import type { FilterModalProps } from "./FilterModal.types";
import { useCustomContext } from "../../hooks";
import { QueryParamContext } from "../../pages";
import { CheckboxSelect } from "../CheckboxSelect";
import styles from "./FilterModal.module.css";
import { PARAM_RULES } from "../../constants";
import { DateInput } from "../DateInput";
import { CurrencyInput } from "../CurrencyInput";

export const FilterModal = ({
  isModalOpen,
  setIsModalOpen,
}: FilterModalProps) => {
  const { queryParams, setQueryParams } = useCustomContext(QueryParamContext);
  const [filters, setFilters] = useState(queryParams);

  useEffect(() => {
    setFilters(queryParams);
  }, [queryParams]);

  const SERIES_OPTIONS = ["LT", "EN"];

  const { SERIES, DATE, AMOUNT } = PARAM_RULES;

  return (
    <Modal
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
            id="date-from"
            label="Date from:"
            value={filters[DATE.NAME][DATE.DATE_FROM.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [DATE.NAME]: {
                  ...prev[DATE.NAME],
                  [DATE.DATE_FROM.NAME]: e.target.value,
                },
              }))
            }
          />
          <span>–</span>
          <DateInput
            id="date-to"
            label="Date to:"
            value={filters[DATE.NAME][DATE.DATE_TO.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [DATE.NAME]: {
                  ...prev[DATE.NAME],
                  [DATE.DATE_TO.NAME]: e.target.value,
                },
              }))
            }
          />
        </div>
        <div className={styles.rangeInputGroup}>
          <CurrencyInput
            id="min-amount"
            label="Min amount:"
            value={filters[AMOUNT.NAME][AMOUNT.MIN_AMOUNT.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [AMOUNT.NAME]: {
                  ...prev[AMOUNT.NAME],
                  [AMOUNT.MIN_AMOUNT.NAME]: e.target.value,
                },
              }))
            }
          />
          <span>–</span>
          <CurrencyInput
            id="max-amount"
            label="Max amount:"
            value={filters[AMOUNT.NAME][AMOUNT.MAX_AMOUNT.NAME]}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                [AMOUNT.NAME]: {
                  ...prev[AMOUNT.NAME],
                  [AMOUNT.MAX_AMOUNT.NAME]: e.target.value,
                },
              }))
            }
          />
        </div>
      </div>
    </Modal>
  );
};
