import { NavLink } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Layers,
  LayoutDashboard,
  Mail,
  UserRoundCog,
  X,
} from "lucide-react";
import type { User } from "../../types/user";

type SidebarProps = {
  open: boolean;
  mobileOpen: boolean;
  onToggle: () => void;
  onCloseMobile: () => void;
  profile: User;
  unreadMessages?: number;
};

const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: "Projetos",
    path: "/admin/projects",
    icon: FolderKanban,
    end: false,
  },
  {
    label: "Stack Tecnológico",
    path: "/admin/skills",
    icon: Layers,
    end: false,
  },
  {
    label: "Perfil & CV",
    path: "/admin/profile",
    icon: UserRoundCog,
    end: false,
  },
  {
    label: "Mensagens",
    path: "/admin/messages",
    icon: Mail,
    end: false,
    showBadge: true,
  },
];

export default function Sidebar({
  open,
  mobileOpen,
  onToggle,
  onCloseMobile,
  profile,
  unreadMessages = 0,
}: SidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen flex-col
          border-r border-[#1e2230]
          bg-[#10131a]
          transition-all duration-300
          ${open ? "w-64" : "lg:w-20 w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Perfil */}
        <div className="flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-[#1e2230] px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-500 to-indigo-600 shadow-sm shadow-violet-500/20">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-semibold text-white">
                  {profile.name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>

            {(open || mobileOpen) && (
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {profile.name}
                </p>

                <span className="mt-0.5 inline-flex items-center rounded-md border border-violet-500/25 bg-violet-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                  {profile.role}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Fechar menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-1 flex-col gap-1.5 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const showCount = item.showBadge && unreadMessages > 0;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={onCloseMobile}
                title={!open ? item.label : undefined}
                className={({ isActive }) =>
                  `
                  relative flex items-center gap-3 rounded-xl
                  px-3 py-2.5
                  text-sm font-medium
                  transition-all duration-200
                  ${
                    isActive
                      ? "border border-violet-500/25 bg-gradient-to-r from-violet-500/15 to-indigo-500/10 text-violet-300 shadow-sm shadow-violet-500/5"
                      : "border border-transparent text-slate-400 hover:bg-[#171b26] hover:text-slate-100"
                  }
                  ${open || mobileOpen ? "justify-start" : "lg:justify-center"}
                  `
                }
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />

                {(open || mobileOpen) && (
                  <span className="truncate">{item.label}</span>
                )}

                {showCount && (open || mobileOpen) && (
                  <span className="ml-auto inline-flex min-w-5 items-center justify-center rounded-full bg-violet-500 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white">
                    {unreadMessages > 99 ? "99+" : unreadMessages}
                  </span>
                )}

                {showCount && !open && !mobileOpen && (
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-400 ring-2 ring-[#10131a]" />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Toggle (Desktop only) */}
        <div className="hidden shrink-0 border-t border-[#1e2230] p-3 lg:block">
          <button
            type="button"
            onClick={onToggle}
            className={`
              flex w-full cursor-pointer items-center rounded-xl
              px-3 py-2.5
              text-sm text-slate-400
              transition
              hover:bg-[#171b26] hover:text-slate-100
              ${open ? "justify-between" : "justify-center"}
            `}
          >
            {open && <span>Recolher</span>}

            {open ? (
              <ChevronLeft className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </button>
        </div>
      </aside>
    </>
  );
}
