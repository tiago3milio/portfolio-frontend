import { useState } from "react";
import { Outlet } from "react-router";

import Sidebar from "../../components/Sidebar";
import { useUser } from "../../../hooks/useUser";
import Topbar from "../../components/Topbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const { data: user, isLoading, isError } = useUser();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0c0e13] text-slate-400">
        Carregando...
      </div>
    );
  }

  if (isError || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0c0e13]">
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((value) => !value)}
        profile={user}
      />

      <main
        className={`
          min-h-screen
          transition-all duration-300
          ${sidebarOpen ? "ml-64" : "ml-20"}
        `}
      >
        <Topbar />

        <div className="p-7">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
