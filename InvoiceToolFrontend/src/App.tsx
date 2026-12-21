import { createBrowserRouter, RouterProvider } from "react-router";
import { ROUTES } from "./constants";
import { Customers, Invoices } from "./pages";
import { AppLayoutShell, QueryParamsShell } from "./shells";

const router = createBrowserRouter([
  {
    element: <AppLayoutShell />,
    children: [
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
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
