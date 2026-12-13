import { createBrowserRouter } from "react-router";
import Login from "../app/pages/auth/login";
import Dashboard from "../app/pages/admin/dashboard";
import { ProtectedRoute } from "./protectedRoute";
import App from "../app/App";
import AdminLayout from "../app/pages/admin/adminLayout";
import ProfilePage from "../app/pages/admin/profilePage";
import ProjectsPage from "../app/pages/admin/projectPage";
import MessagesPage from "../app/pages/admin/messagesPage";
import SkillsPage from "../app/pages/admin/skillsPage";
import ForgotPasswordPage from "../app/pages/auth/forgot-password";
import ResetPasswordPage from "../app/pages/auth/reset-password";
import NotFoundPage from "../app/pages/NotFound-page";
import ThankYouPage from "../app/pages/ThankYouPage";
import PrivacyPolicyPage from "../app/pages/PrivacyPolicyPage";
import TermsPage from "../app/pages/TermsPage";
import { RootLayout } from "../app/components/RootLayout";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/obrigado",
        element: <ThankYouPage />,
      },
      {
        path: "/privacidade",
        element: <PrivacyPolicyPage />,
      },
      {
        path: "/termos",
        element: <TermsPage />,
      },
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
                path: "/admin/skills",
                element: <SkillsPage />,
              },
              {
                path: "/admin/profile",
                element: <ProfilePage />,
              },
              {
                path: "/admin/messages",
                element: <MessagesPage />,
              },
            ],
          },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
