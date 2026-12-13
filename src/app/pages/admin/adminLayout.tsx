import { useState } from "react";
import { Outlet } from "react-router";

import Sidebar from "../../components/Sidebar";
import { useUser } from "../../../hooks/useUser";
import { useMessages } from "../../../hooks/useMessages";
import Topbar from "../../components/Topbar";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: user, isLoading, isError } = useUser();
  const { data: messages = [] } = useMessages();

  const unreadMessages = messages.filter((msg) => !msg.read).length;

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
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0c0e13] text-slate-100">
      <Sidebar
        open={sidebarOpen}
        mobileOpen={mobileMenuOpen}
        onToggle={() => setSidebarOpen((value) => !value)}
        onCloseMobile={() => setMobileMenuOpen(false)}
        profile={user}
        unreadMessages={unreadMessages}
      />

      <main
        className={`
          min-h-screen min-w-0 overflow-x-hidden
          transition-all duration-300
          ${sidebarOpen ? "lg:ml-64" : "lg:ml-20"}
        `}
      >
        <Topbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <div className="px-4 py-6 pb-10 sm:px-7 sm:py-7 sm:pb-12">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
