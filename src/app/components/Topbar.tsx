import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  BsBell,
  BsBoxArrowRight,
  BsBoxArrowUpRight,
  BsPerson,
  BsChevronDown,
} from "react-icons/bs";

import { useUser } from "../../hooks/useUser";
import { removeToken } from "../../lib/auth";

const PAGE_TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/projects": "Projetos",
  "/admin/profile": "Perfil",
};

const PAGE_DESCRIPTIONS: Record<string, string> = {
  "/admin": "Visão geral do seu portfolio.",
  "/admin/projects": "Gerencie os projetos do seu portfolio.",
  "/admin/profile": "Gerencie as suas informações pessoais.",
};

export default function Topbar() {
  const [profileOpen, setProfileOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const { data: user } = useUser();

  const title = PAGE_TITLES[location.pathname] ?? "Administração";

  const description =
    PAGE_DESCRIPTIONS[location.pathname] ??
    "Painel de administração.";

  const handleLogout = () => {
    removeToken();

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0c0e13]/90 backdrop-blur-xl">
      <div className="flex h-[72px] items-center justify-between px-7">
        {/* Contexto */}
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-white">
            {title}
          </h1>

          <p className="mt-0.5 text-xs text-slate-500">
            {description}
          </p>
        </div>

        {/* Ações */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Notificações"
            className="
              relative flex h-10 w-10 items-center justify-center
              rounded-xl border border-slate-800
              bg-slate-900/60
              text-slate-400
              transition
              hover:border-slate-700
              hover:bg-slate-800
              hover:text-slate-200
            "
          >
            <BsBell className="h-4 w-4" />

            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-cyan-400" />
          </button>

          <button
            type="button"
            className="
              hidden h-10 items-center gap-2
              rounded-xl border border-slate-800
              bg-slate-900/60
              px-3
              text-sm text-slate-400
              transition
              hover:border-slate-700
              hover:bg-slate-800
              hover:text-slate-200
              sm:flex
            "
          >
            <BsBoxArrowUpRight className="h-4 w-4" />

            <span>Ver portfolio</span>
          </button>

          {/* Perfil */}
          <div className="relative ml-1">
            <button
              type="button"
              onClick={() => setProfileOpen((value) => !value)}
              className="
                flex items-center gap-2 rounded-xl
                p-1.5
                transition
                hover:bg-slate-800
              "
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-700">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600 text-sm font-semibold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <BsChevronDown
                className={`
                  hidden h-3.5 w-3.5 text-slate-500
                  transition-transform sm:block
                  ${profileOpen ? "rotate-180" : ""}
                `}
              />
            </button>

            {/* Dropdown */}
            {profileOpen && (
              <div
                className="
                  absolute right-0 top-[calc(100%+10px)]
                  w-60 overflow-hidden
                  rounded-2xl
                  border border-slate-800
                  bg-[#10131a]
                  p-2
                  shadow-2xl shadow-black/30
                "
              >
                {/* User */}
                <div className="border-b border-slate-800 px-3 py-3">
                  <p className="truncate text-sm font-medium text-white">
                    {user?.name}
                  </p>

                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {user?.email}
                  </p>
                </div>

                {/* Perfil */}
                <Link
                  to="/admin/profile"
                  onClick={() => setProfileOpen(false)}
                  className="
                    mt-2 flex items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm text-slate-400
                    transition
                    hover:bg-slate-800
                    hover:text-white
                  "
                >
                  <BsPerson className="h-4 w-4" />

                  <span>Meu perfil</span>
                </Link>

                {/* Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    flex w-full items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm text-red-400
                    transition
                    hover:bg-red-500/10
                    hover:text-red-300
                  "
                >
                  <BsBoxArrowRight className="h-4 w-4" />

                  <span>Sair</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}