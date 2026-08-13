import { useProjects } from "../../../hooks/useProjects";
import { ProjectCard } from "../../components/ProjectCard";

export default function ProjectsPage() {
  const { data: projects = [], isLoading, isError } = useProjects();

  if (isLoading) {
    return (
      <section>
        <h1 className="text-2xl font-semibold text-white">Projetos</h1>

        <p className="mt-2 text-sm text-slate-500">
          Gestão dos projetos do portfolio.
        </p>

        <div className="mt-8 flex min-h-48 items-center justify-center rounded-xl border border-[#1e2230] bg-[#13161e]">
          <p className="text-sm text-slate-500">Carregando projetos...</p>
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <section>
        <h1 className="text-2xl font-semibold text-white">Projetos</h1>

        <p className="mt-2 text-sm text-slate-500">
          Gestão dos projetos do portfolio.
        </p>

        <div className="mt-8 rounded-xl border border-red-500/20 bg-red-500/5 p-6">
          <p className="text-sm text-red-400">
            Não foi possível carregar os projetos.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="flex items-end justify-between">
        <button
          type="button"
          className="
            inline-flex items-center gap-2
            rounded-xl
            bg-gradient-to-r from-violet-500 to-indigo-500
            px-4 py-2.5
            text-sm font-medium text-white
            transition
            hover:from-violet-600
            hover:to-indigo-600
          "
        >
          + Novo projeto
        </button>
      </div>

      {isLoading && (
        <p className="mt-8 text-sm text-slate-400">A carregar projetos...</p>
      )}

      {isError && (
        <p className="mt-8 text-sm text-red-400">
          Não foi possível carregar os projetos.
        </p>
      )}

      {!isLoading && !isError && (
        <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              admin
            />
          ))}
        </div>
      )}
    </section>
  );
}
