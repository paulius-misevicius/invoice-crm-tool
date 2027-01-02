import { generatePath } from "react-router";

type SellerId = string | number;
type InvoiceId = string | number;
type CustomerId = string | number;

export const ROUTES = {
  HOME: {
    PATTERN: "/sellers/:sellerId",
    LINK: function ({ sellerId }: { sellerId: SellerId }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
      });
    },
  },
  CUSTOMER_LIST: {
    PATTERN: "/sellers/:sellerId/customers",
    LINK: function ({ sellerId }: { sellerId: SellerId }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
      });
    },
  },
  CUSTOMER: {
    PATTERN: "/sellers/:sellerId/customers/:customerId",
    LINK: function ({
      sellerId,
      customerId,
    }: {
      sellerId: SellerId;
      customerId: CustomerId;
    }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
        customerId: String(customerId),
      });
    },
  },
  INVOICE_LIST: {
    PATTERN: "/sellers/:sellerId/invoices",
    LINK: function ({ sellerId }: { sellerId: SellerId }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
      });
    },
  },
  INVOICE: {
    PATTERN: "/sellers/:sellerId/invoices/:invoiceId",
    LINK: function ({
      sellerId,
      invoiceId,
    }: {
      sellerId: SellerId;
      invoiceId: InvoiceId;
    }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
        invoiceId: String(invoiceId),
      });
    },
  },
  NEW_INVOICE: {
    PATTERN: "/sellers/:sellerId/invoices/new",
    LINK: function ({ sellerId }: { sellerId: SellerId }) {
      return generatePath(this.PATTERN, {
        sellerId: String(sellerId),
      });
    },
  },
};
