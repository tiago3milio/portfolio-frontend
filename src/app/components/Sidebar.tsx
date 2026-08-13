import { NavLink } from "react-router";
import type { User } from "../../types/user";

import {
  GridIcon,
  FolderIcon,
  UserIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "./icons";

type SidebarProps = {
  open: boolean;
  onToggle: () => void;
  profile: User;
};

const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: GridIcon,
  },
  {
    label: "Projetos",
    path: "/admin/projects",
    icon: FolderIcon,
  },
  {
    label: "Perfil",
    path: "/admin/profile",
    icon: UserIcon,
  },
];

export default function Sidebar({
  open,
  onToggle,
  profile,
}: SidebarProps) {
  return (
    <aside
      className={`
        fixed left-0 top-0 z-40 h-screen
        border-r border-slate-800
        bg-[#10131a]
        transition-all duration-300
        ${open ? "w-64" : "w-20"}
      `}
    >
      {/* Perfil */}
      <div className="flex items-center gap-3 border-b border-slate-800 p-4">
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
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

        {open && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {profile.name}
            </p>

            <p className="text-xs uppercase text-slate-500">
              {profile.role}
            </p>
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-1 p-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/admin"}
              className={({ isActive }) =>
                `
                flex items-center gap-3 rounded-xl
                px-3 py-3
                text-sm font-medium
                transition-all duration-200
                ${
                  isActive
                    ? "bg-cyan-500/10 text-cyan-400"
                    : "text-slate-500 hover:bg-slate-800/70 hover:text-slate-200"
                }
                ${open ? "justify-start" : "justify-center"}
                `
              }
            >
              <Icon />

              {open && <span>{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Toggle */}
      <div className="absolute bottom-0 left-0 w-full border-t border-slate-800 p-3">
        <button
          type="button"
          onClick={onToggle}
          className={`
            flex w-full items-center rounded-xl
            px-3 py-3
            text-sm text-slate-500
            transition
            hover:bg-slate-800 hover:text-slate-200
            ${open ? "justify-between" : "justify-center"}
          `}
        >
          {open && <span>Recolher</span>}

          {open ? <ChevronLeftIcon /> : <ChevronRightIcon />}
        </button>
      </div>
    </aside>
  );
}