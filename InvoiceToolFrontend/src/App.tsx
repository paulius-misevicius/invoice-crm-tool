import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTES } from "./constants";
import { CustomerList, Invoice, InvoiceList } from "./pages";
import { AppLayoutShell, QueryParamsShell, SellerInfoShell } from "./shells";

const router = createBrowserRouter([
  {
    element: <SellerInfoShell />,
    children: [
      {
        element: <AppLayoutShell />,
        children: [
          {
            element: <QueryParamsShell />,
            children: [
              {
                path: ROUTES.CUSTOMER_LIST.PATTERN,
                element: <CustomerList />,
              },
              {
                path: ROUTES.INVOICE_LIST.PATTERN,
                element: <InvoiceList />,
              },
            ],
          },
          {
            path: ROUTES.INVOICE.PATTERN,
            element: <Invoice />,
          },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
