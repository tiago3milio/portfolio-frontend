import {
  BsArrowUpRight,
  BsFolder,
  BsFolderPlus,
  BsGear,
  BsGraphUpArrow,
} from "react-icons/bs";
import { useNavigate } from "react-router";

import { useUser } from "../../../hooks/useUser";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";

export default function DashboardPage() {
  const navigate = useNavigate();

  const { data: user } = useUser();

  const firstName = user?.name?.split(" ")[0] ?? "Utilizador";

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Hero */}
      <section>
        <div className="relative overflow-hidden rounded-2xl border border-[#1e2230] bg-[#13161e] p-8">
          {/* Glow */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

          <div className="relative">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />

              <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                Sistema online
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white">
              Olá, {firstName} 👋
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#8b91a8]">
              Bem-vindo ao painel administrativo. Aqui podes gerir
              os projetos e as informações do teu portfolio.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/admin/projects")}
                className="
                  inline-flex items-center gap-2
                  rounded-xl
                  bg-gradient-to-r from-violet-500 to-indigo-500
                  px-4 py-2.5
                  text-sm font-medium text-white
                  shadow-lg shadow-violet-500/10
                  transition
                  hover:-translate-y-0.5
                  hover:shadow-violet-500/20
                "
              >
                <BsFolderPlus className="h-4 w-4" />

                Novo projeto
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/profile")}
                className="
                  inline-flex items-center gap-2
                  rounded-xl
                  border border-[#282d3d]
                  bg-[#181b24]
                  px-4 py-2.5
                  text-sm font-medium text-[#c5c9d8]
                  transition
                  hover:border-[#363c50]
                  hover:bg-[#1c202b]
                  hover:text-white
                "
              >
                <BsGear className="h-4 w-4" />

                Editar perfil
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Projetos"
            value="0"
            description="Total de projetos"
            icon={<BsFolder />}
          />

          <StatCard
            title="Publicados"
            value="0"
            description="Projetos visíveis"
            icon={<BsArrowUpRight />}
          />

          <StatCard
            title="Rascunhos"
            value="0"
            description="Projetos em desenvolvimento"
            icon={<BsGraphUpArrow />}
          />

          <StatCard
            title="Visibilidade"
            value="0%"
            description="Projetos publicados"
            icon={<BsArrowUpRight />}
          />
        </div>
      </section>

      {/* Recent projects + quick actions */}
      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* Recent projects */}
        <Card>
          <CardHeader className="border-b border-[#1e2230]">
            <CardTitle className="text-base font-semibold text-white">
              Projetos recentes
            </CardTitle>

            <CardDescription className="text-[#6b7399]">
              Os últimos projetos adicionados ao portfolio.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <EmptyProjects />
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold text-white">
              Ações rápidas
            </CardTitle>

            <CardDescription className="text-[#6b7399]">
              Aceda rapidamente às principais áreas.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-2">
            <QuickAction
              icon={<BsFolderPlus />}
              title="Novo projeto"
              description="Adicionar um projeto"
              onClick={() => navigate("/admin/projects")}
            />

            <QuickAction
              icon={<BsGear />}
              title="Editar perfil"
              description="Atualizar informações"
              onClick={() => navigate("/admin/profile")}
            />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="relative overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-[#7d849d]">
              {title}
            </p>

            <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {value}
            </p>

            <p className="mt-1 text-xs text-[#5f667d]">
              {description}
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-500/10 bg-violet-500/10 text-violet-400">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function QuickAction({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="
        flex w-full items-center gap-3
        rounded-xl
        border border-transparent
        p-3
        text-left
        transition
        hover:border-[#282d3d]
        hover:bg-[#181b24]
      "
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-[#d7dae5]">
          {title}
        </p>

        <p className="mt-0.5 text-xs text-[#626a82]">
          {description}
        </p>
      </div>
    </button>
  );
}

function EmptyProjects() {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#292e3d] bg-[#10131a]/60 px-6 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
        <BsFolder className="h-5 w-5" />
      </div>

      <p className="mt-4 text-sm font-medium text-[#c8ccda]">
        Ainda não existem projetos
      </p>

      <p className="mt-1 max-w-sm text-xs leading-5 text-[#626a82]">
        Quando adicionares projetos, eles aparecerão aqui.
      </p>
    </div>
  );
}