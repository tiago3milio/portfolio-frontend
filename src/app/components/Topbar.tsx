import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import {
  ChevronDown,
  ExternalLink,
  LogOut,
  Menu,
  UserRound,
} from "lucide-react";

import { useUser } from "../../hooks/useUser";
import { removeToken } from "../../lib/auth";

const PAGE_TITLES: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/projects": "Projetos",
  "/admin/skills": "Stack Tecnológico",
  "/admin/profile": "Perfil & CV",
  "/admin/messages": "Mensagens",
};

const PAGE_DESCRIPTIONS: Record<string, string> = {
  "/admin": "Visão geral do seu portfolio.",
  "/admin/projects": "Gerencie, publique e reordene os projetos do seu portfolio.",
  "/admin/skills": "Edite categorias, tecnologias e textos da secção Stack Tecnológico.",
  "/admin/profile": "Gerencie o seu perfil público, currículo e stack tecnológica.",
  "/admin/messages": "Caixa de entrada de contactos recebidos pelo portfolio.",
};

type TopbarProps = {
  onOpenMobileMenu: () => void;
};

export default function Topbar({ onOpenMobileMenu }: TopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const { data: user } = useUser();

  const title = PAGE_TITLES[location.pathname] ?? "Administração";
  const description =
    PAGE_DESCRIPTIONS[location.pathname] ?? "Painel de administração.";

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setProfileOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleLogout = () => {
    removeToken();
    navigate("/auth/login", { replace: true });
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#1e2230] bg-[#0c0e13]/90 backdrop-blur-xl">
      <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1e2230] bg-[#13161e] text-slate-300 transition hover:border-violet-500/40 hover:text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {description}
            </p>
          </div>
        </div>

        {/* Ações */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="
              hidden h-10 items-center gap-2
              rounded-xl border border-[#1e2230]
              bg-[#13161e]
              px-3.5
              text-sm text-slate-300
              transition
              hover:border-violet-500/40
              hover:bg-[#171b26]
              hover:text-white
              sm:flex
            "
          >
            <ExternalLink className="h-4 w-4 text-violet-400" />
            <span>Ver portfolio</span>
          </a>

          {/* Perfil */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setProfileOpen((value) => !value)}
              className="
                flex cursor-pointer items-center gap-2 rounded-xl
                p-1.5
                transition
                hover:bg-[#171b26]
              "
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <div className="h-9 w-9 overflow-hidden rounded-full border border-violet-500/30">
                {user?.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-semibold text-white">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <ChevronDown
                className={`
                  hidden h-4 w-4 text-slate-500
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
                  border border-[#1e2230]
                  bg-[#10131a]
                  p-2
                  shadow-2xl shadow-black/40
                "
              >
                <div className="border-b border-[#1e2230] px-3 py-3">
                  <p className="truncate text-sm font-medium text-white">
                    {user?.name}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-slate-500">
                    {user?.email}
                  </p>
                </div>

                <Link
                  to="/admin/profile"
                  onClick={() => setProfileOpen(false)}
                  className="
                    mt-2 flex items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm text-slate-300
                    transition
                    hover:bg-[#171b26]
                    hover:text-white
                  "
                >
                  <UserRound className="h-4 w-4 text-violet-400" />
                  <span>Perfil & CV</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="
                    flex w-full cursor-pointer items-center gap-3
                    rounded-xl px-3 py-2.5
                    text-sm text-red-400
                    transition
                    hover:bg-red-500/10
                    hover:text-red-300
                  "
                >
                  <LogOut className="h-4 w-4" />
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
