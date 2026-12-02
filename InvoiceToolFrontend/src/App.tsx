import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTES } from "./constants";
import { CustomerList } from "./components/CustomerList";
import { InvoiceList } from "./components/InvoiceList";

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <CustomerList />,
  },
  {
    path: ROUTES.INVOICES,
    element: <InvoiceList />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
