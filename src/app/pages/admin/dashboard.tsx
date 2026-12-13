import { useState } from "react";
import {
  ArrowUpRight,
  Eye,
  FileEdit,
  FolderKanban,
  FolderPlus,
  Globe,
  Layers,
  Mail,
  Pencil,
  Sparkles,
  UserRoundCog,
} from "lucide-react";
import { useNavigate } from "react-router";

import { useUser } from "../../../hooks/useUser";
import { useAdminProjects } from "../../../hooks/useProjects";
import { useMessages } from "../../../hooks/useMessages";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { ProjectDetailsModal } from "../../components/projects/ProjectDetailModel";
import type { Project } from "../../../types/project";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const { data: user } = useUser();
  const { data: projects = [], isLoading } = useAdminProjects();
  const { data: messages = [] } = useMessages();

  const totalProjects = projects.length;
  const publishedProjects = projects.filter(
    (project) => project.status === "PUBLISHED",
  ).length;
  const draftProjects = projects.filter(
    (project) => project.status === "DRAFT",
  ).length;
  const featuredProjects = projects.filter(
    (project) => project.featured,
  ).length;
  const unreadMessages = messages.filter((msg) => !msg.read).length;

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const firstName = user?.name?.split(" ")[0] ?? "Utilizador";

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Hero Banner */}
      <section>
        <div className="relative overflow-hidden rounded-2xl border border-[#1e2230] bg-[#13161e] p-6 sm:p-8">
          {/* Glow */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

          <div className="relative">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
              <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                Sistema online
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Olá, {firstName} 👋
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#8b91a8]">
              Bem-vindo ao painel administrativo. Aqui podes gerir os projetos,
              perfil público, currículo e mensagens recebidas pelo teu portfolio.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("/admin/projects?new=1")}
                className="
                  inline-flex cursor-pointer items-center gap-2
                  rounded-xl
                  bg-gradient-to-r from-violet-500 to-indigo-500
                  px-4 py-2.5
                  text-sm font-medium text-white
                  shadow-lg shadow-violet-500/15
                  transition
                  hover:-translate-y-0.5
                  hover:from-violet-600 hover:to-indigo-600
                  hover:shadow-violet-500/25
                "
              >
                <FolderPlus className="h-4 w-4" />
                Novo projeto
              </button>

              <button
                type="button"
                onClick={() => navigate("/admin/profile")}
                className="
                  inline-flex cursor-pointer items-center gap-2
                  rounded-xl
                  border border-[#282d3d]
                  bg-[#181b24]
                  px-4 py-2.5
                  text-sm font-medium text-[#c5c9d8]
                  transition
                  hover:border-violet-500/40
                  hover:bg-[#1c202b]
                  hover:text-white
                "
              >
                <UserRoundCog className="h-4 w-4 text-violet-400" />
                Perfil & CV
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
            value={isLoading ? "..." : String(totalProjects)}
            description={`${publishedProjects} publicados · ${draftProjects} rascunhos`}
            icon={<FolderKanban className="h-4 w-4" />}
            onClick={() => navigate("/admin/projects")}
          />

          <StatCard
            title="Publicados"
            value={isLoading ? "..." : String(publishedProjects)}
            description="Visíveis no portfólio público"
            icon={<Globe className="h-4 w-4" />}
            onClick={() => navigate("/admin/projects")}
          />

          <StatCard
            title="Em destaque"
            value={isLoading ? "..." : String(featuredProjects)}
            description="Projetos destacados"
            icon={<Sparkles className="h-4 w-4" />}
            onClick={() => navigate("/admin/projects")}
          />

          <StatCard
            title="Mensagens"
            value={String(unreadMessages)}
            description={
              unreadMessages === 1
                ? "1 mensagem por ler"
                : `${unreadMessages} mensagens por ler`
            }
            icon={<Mail className="h-4 w-4" />}
            highlight={unreadMessages > 0}
            onClick={() => navigate("/admin/messages")}
          />
        </div>
      </section>

      {/* Recent projects + quick actions */}
      <section className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Recent projects */}
        <Card className="min-w-0 gap-0">
          <CardHeader className="flex flex-row items-center justify-between gap-4 border-b border-[#1e2230] pb-5">
            <div className="min-w-0">
              <CardTitle className="text-base font-semibold text-white">
                Projetos recentes
              </CardTitle>
              <CardDescription className="mt-1 text-xs text-[#6b7399]">
                Os últimos projetos adicionados ao portfolio.
              </CardDescription>
            </div>

            {projects.length > 0 && (
              <button
                type="button"
                onClick={() => navigate("/admin/projects")}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-violet-400 transition hover:bg-violet-500/10 hover:text-violet-300"
              >
                Ver todos
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </CardHeader>

          <CardContent className="p-5 sm:p-6">
            {isLoading ? (
              <div className="space-y-3">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="h-20 animate-pulse rounded-xl border border-[#1e2230] bg-[#10131a]"
                  />
                ))}
              </div>
            ) : recentProjects.length === 0 ? (
              <EmptyProjects onCreate={() => navigate("/admin/projects?new=1")} />
            ) : (
              <div className="space-y-3">
                {recentProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group flex flex-col gap-4 rounded-xl border border-[#1e2230] bg-[#10131a] p-3.5 transition hover:border-violet-500/30 hover:bg-[#141824] sm:flex-row sm:items-center"
                  >
                    {/* Thumbnail */}
                    <div className="h-16 w-full shrink-0 overflow-hidden rounded-lg border border-[#1e2230] bg-[#181b24] sm:h-14 sm:w-20">
                      {project.thumbnail ? (
                        <img
                          src={project.thumbnail}
                          alt={project.title}
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-slate-600">
                          <FolderKanban className="h-5 w-5" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold text-white">
                          {project.title}
                        </p>

                        {/* Status Badge */}
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                            project.status === "PUBLISHED"
                              ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                              : "border border-amber-500/25 bg-amber-500/10 text-amber-300"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              project.status === "PUBLISHED"
                                ? "bg-emerald-400"
                                : "bg-amber-400"
                            }`}
                          />
                          {project.status === "PUBLISHED"
                            ? "Publicado"
                            : "Rascunho"}
                        </span>

                        {project.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/25 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                            Destaque
                          </span>
                        )}
                      </div>

                      {/* Tags */}
                      {Array.isArray(project.technologies) &&
                        project.technologies.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {project.technologies.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#24293a] bg-[#161a26] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                            {project.technologies.length > 3 && (
                              <span className="rounded-md bg-[#161a26] px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                                +{project.technologies.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                    </div>

                    {/* Quick actions */}
                    <div className="flex shrink-0 items-center gap-2 sm:ml-auto">
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#262b3d] bg-[#161a26] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white sm:flex-initial"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Pré-visualizar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/admin/projects?edit=${project.id}`)
                        }
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-violet-500/25 hover:text-white sm:flex-initial"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Editar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card className="h-fit min-w-0 gap-0">
          <CardHeader className="border-b border-[#1e2230] pb-5">
            <CardTitle className="text-base font-semibold text-white">
              Ações rápidas
            </CardTitle>
            <CardDescription className="mt-1 text-xs text-[#6b7399]">
              Aceda rapidamente às principais áreas.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-2 p-4">
            <QuickAction
              icon={<FolderPlus className="h-4 w-4" />}
              title="Novo projeto"
              description="Adicionar um projeto ao portfólio"
              onClick={() => navigate("/admin/projects?new=1")}
            />

            <QuickAction
              icon={<FileEdit className="h-4 w-4" />}
              title="Gerir projetos"
              description="Publicar, destacar e reordenar"
              onClick={() => navigate("/admin/projects")}
            />

            <QuickAction
              icon={<Layers className="h-4 w-4" />}
              title="Stack Tecnológico"
              description="Gerir categorias e tecnologias"
              onClick={() => navigate("/admin/skills")}
            />

            <QuickAction
              icon={<UserRoundCog className="h-4 w-4" />}
              title="Perfil & CV"
              description="Foto, bio, stack e currículo PDF"
              onClick={() => navigate("/admin/profile")}
            />

            <QuickAction
              icon={<Mail className="h-4 w-4" />}
              title="Mensagens"
              description={
                unreadMessages > 0
                  ? `${unreadMessages} por ler na caixa de entrada`
                  : "Ver contactos recebidos"
              }
              onClick={() => navigate("/admin/messages")}
            />
          </CardContent>
        </Card>
      </section>

      {/* Preview Modal */}
      <ProjectDetailsModal
        project={previewProject}
        isOpen={!!previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </div>
  );
}

function StatCard({
  title,
  value,
  description,
  icon,
  highlight = false,
  onClick,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ReactNode;
  highlight?: boolean;
  onClick?: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className={`relative overflow-hidden transition ${
        onClick
          ? "cursor-pointer hover:border-violet-500/35 hover:bg-[#161a24]"
          : ""
      } ${highlight ? "border-violet-500/35" : ""}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-[#7d849d]">{title}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {value}
            </p>
            <p className="mt-1 truncate text-xs text-[#5f667d]">{description}</p>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 text-violet-400">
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
        flex w-full cursor-pointer items-center gap-3
        rounded-xl
        border border-transparent
        p-3
        text-left
        transition
        hover:border-[#282d3d]
        hover:bg-[#181b24]
      "
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-violet-500/15 bg-violet-500/10 text-violet-400">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-medium text-[#d7dae5]">{title}</p>
        <p className="mt-0.5 truncate text-xs text-[#626a82]">{description}</p>
      </div>
    </button>
  );
}

function EmptyProjects({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#292e3d] bg-[#10131a]/60 px-6 py-8 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
        <FolderKanban className="h-5 w-5" />
      </div>

      <p className="mt-4 text-sm font-medium text-[#c8ccda]">
        Ainda não existem projetos
      </p>

      <p className="mt-1 max-w-sm text-xs leading-5 text-[#626a82]">
        Quando adicionares projetos, eles aparecerão aqui com ações rápidas.
      </p>

      <button
        type="button"
        onClick={onCreate}
        className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-2 text-xs font-medium text-white transition hover:from-violet-600 hover:to-indigo-600"
      >
        <FolderPlus className="h-3.5 w-3.5" />
        Criar primeiro projeto
      </button>
    </div>
  );
}
