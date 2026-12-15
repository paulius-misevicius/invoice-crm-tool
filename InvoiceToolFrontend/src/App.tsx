import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTES } from "./constants";
import { Customers } from "./pages/Customers";
import { Invoices } from "./pages/Invoices";

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Customers />,
  },
  {
    path: ROUTES.INVOICES,
    element: <Invoices />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
