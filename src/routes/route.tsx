import { createBrowserRouter } from "react-router";
import Login from "../app/pages/auth/login";
import Dashboard from "../app/pages/admin/dashboard";
import { ProtectedRoute } from "./protectedRoute";
import App from "../app/App";
import AdminLayout from "../app/pages/admin/adminLayout";
import ProfilePage from "../app/pages/admin/profilePage";
import ProjectsPage from "../app/pages/admin/projectPage";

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
          }
        ],
      },
    ],
  },
]);
