import { useState } from "react";
import { Plus } from "lucide-react";
import { ProjectCard } from "../../components/ProjectCard";
import ProjectModal from "../../components/ProjectModal";
import { useProjects } from "../../../hooks/useProjects";
import { Button } from "../../components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { createProject } from "../../../api/projects";

export default function ProjectsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const createProjectMutation = useMutation({
    mutationFn: createProject,
  });

  const { data: projects, isLoading, isError } = useProjects();

  if (isLoading) {
    return (
      <section>
        <h1 className="text-2xl font-semibold text-white">Projetos</h1>

        <p className="mt-2 text-sm text-slate-500">A carregar projetos...</p>
      </section>
    );
  }

  if (isError) {
    return (
      <section>
        <h1 className="text-2xl font-semibold text-white">Projetos</h1>

        <p className="mt-2 text-sm text-red-400">
          Não foi possível carregar os projetos.
        </p>
      </section>
    );
  }

  return (
    <>
      <section>
        {/* Header */}
        <div className="mb-8 flex gap-4 justify-end">
          <Button
            onClick={() => setModalOpen(true)}
            className="
              w-full
              bg-gradient-to-r
              from-cyan-500
              to-blue-500
              hover:from-cyan-600
              hover:to-indigo-600
              sm:w-auto
            "
          >
            <Plus className="mr-2 h-4 w-4" />
            Novo projeto
          </Button>
        </div>

        {/* Projects */}
        {projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                admin
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
            <p className="text-sm text-slate-400">
              Ainda não existem projetos.
            </p>

            <Button
              onClick={() => setModalOpen(true)}
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-500"
            >
              Criar primeiro projeto
            </Button>
          </div>
        )}
      </section>

      <ProjectModal
        open={modalOpen}
        isSubmitting={createProjectMutation.isPending}
        onClose={() => setModalOpen(false)}
        onSubmit={(data) => {
          createProjectMutation.mutate({
            ...data,
            technologies: data.technologies
              .split(",")
              .map((technology) => technology.trim())
              .filter(Boolean),
          });
        }}
      />
    </>
  );
}
