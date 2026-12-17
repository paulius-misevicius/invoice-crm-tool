import { Modal } from "../Modal";
import type { FilterModalProps } from "./FilterModal.types";

export const FilterModal = ({
  isModalOpen,
  setIsModalOpen,
}: FilterModalProps) => {
  return (
    <Modal
      isOpen={isModalOpen}
      setIsOpen={setIsModalOpen}
      title="Filter results"
      submitText="Apply filters"
    >
      <p>Filtering...</p>
    </Modal>
  );
};
