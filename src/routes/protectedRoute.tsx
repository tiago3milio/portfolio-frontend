import { Navigate, Outlet } from "react-router";
import { useUser } from "../hooks/useUser";
import { getToken } from "../lib/auth";

export function ProtectedRoute() {
  const { isLoading, isError } = useUser();

  if (!getToken()) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) {
    return <p>Carregando...</p>;
  }

  if (isError) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
