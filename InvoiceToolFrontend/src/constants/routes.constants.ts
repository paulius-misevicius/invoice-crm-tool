import { generatePath } from "react-router";

export const ROUTES = {
  HOME: {
    PATTERN: "/",
    LINK: function () {
      return generatePath(this.PATTERN);
    },
  },
  CUSTOMER_LIST: {
    PATTERN: "/customers",
    LINK: function () {
      return generatePath(this.PATTERN);
    },
  },
  INVOICE_LIST: {
    PATTERN: "/invoices",
    LINK: function () {
      return generatePath(this.PATTERN);
    },
  },
  INVOICE: {
    PATTERN: "/invoices/:invoiceId",
    LINK: function (invoiceId: string | number) {
      return generatePath(this.PATTERN, {
        invoiceId: String(invoiceId),
      });
    },
  },
  NEW_INVOICE: {
    PATTERN: "/invoices/new",
    LINK: function () {
      return generatePath(this.PATTERN);
    },
  },
};
