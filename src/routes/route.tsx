import { createBrowserRouter } from "react-router";
import Login from "../app/pages/auth/login";
import Dashboard from "../app/pages/admin/dashboard";
import { ProtectedRoute } from "./protectedRoute";
import App from "../app/App";
import AdminLayout from "../app/pages/admin/adminLayout";
import ProfilePage from "../app/pages/admin/profilePage";
import ProjectsPage from "../app/pages/admin/projectPage";
import ForgotPasswordPage from "../app/pages/auth/forgot-password";
import ResetPasswordPage from "../app/pages/auth/reset-password";
import NotFoundPage from "../app/pages/NotFound-page";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  { path: "*", element: <NotFoundPage /> },
  {
    path: "/auth/login",
    element: <Login />,
  },
  { path: "/auth/forgot-password", element: <ForgotPasswordPage /> },
  { path: "/auth/reset-password", element: <ResetPasswordPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "/admin/projects",
            element: <ProjectsPage />,
          },
          {
            path: "/admin/profile",
            element: <ProfilePage />,
          },
        ],
      },
    ],
  },
]);
