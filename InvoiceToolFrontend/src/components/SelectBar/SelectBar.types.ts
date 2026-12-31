export interface SelectBarProps {
  handleDownload: () => void;
  isDownloadPending: boolean;
  cancelSelect: () => void;
  selectedCount: number;
  totalCount: number;
}
