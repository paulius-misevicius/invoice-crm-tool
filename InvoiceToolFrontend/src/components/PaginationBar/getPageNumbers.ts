import { NAV_PAGE_BREAKPOINT } from "./PaginationBar.constants";

export const getPageNumbers = (page: number, totalPages: number) => {
  if (page < 1 || page > totalPages) return;

  const isShortVersion = totalPages <= NAV_PAGE_BREAKPOINT + 1;
  const isStartVersion = page < NAV_PAGE_BREAKPOINT;
  const isEndVersion = page > totalPages + 1 - NAV_PAGE_BREAKPOINT;

  if (isShortVersion) {
    return [...Array.from({ length: totalPages }, (_, i) => i + 1)];
  }
  if (isStartVersion) {
    return [
      ...Array.from({ length: NAV_PAGE_BREAKPOINT }, (_, i) => i + 1),
      "...",
      totalPages,
    ];
  }
  if (isEndVersion) {
    return [
      1,
      "...",
      ...Array.from(
        { length: NAV_PAGE_BREAKPOINT },
        (_, i) => i + totalPages + 1 - NAV_PAGE_BREAKPOINT,
      ),
    ];
  }
  return [1, "...", page - 1, page, page + 1, "...", totalPages];
};
