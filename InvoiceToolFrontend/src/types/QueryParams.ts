import type { useInvoiceQueryParams } from "../hooks";

export type QueryParams = ReturnType<
  typeof useInvoiceQueryParams
>["queryParams"];
