import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTES } from "./constants";
import { Customers } from "./pages/Customers";
import { Invoices } from "./pages/Invoices";
import { QueryParamsShell } from "./shells/QueryParamsShell";

const router = createBrowserRouter([
  {
    element: <QueryParamsShell />,
    children: [
      {
        path: ROUTES.HOME,
        element: <Customers />,
      },
      {
        path: ROUTES.INVOICES,
        element: <Invoices />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
