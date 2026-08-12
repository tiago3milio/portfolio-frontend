import { createBrowserRouter } from "react-router";
import Login from "../app/pages/auth/login";
import Dashboard from "../app/pages/admin/dashboard";
import { ProtectedRoute } from "./protectedRoute";
import App from "../app/App";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <Dashboard />,
      },
    ],
  },
]);
