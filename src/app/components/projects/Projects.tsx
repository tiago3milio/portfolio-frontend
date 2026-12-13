import { motion } from "motion/react";
import { Github, RefreshCw } from "lucide-react";
import { Button } from "../ui/button";
import { useProjects } from "../../../hooks/useProjects";
import { usePublicProfile } from "../../../hooks/useUser";
import { ProjectCard } from "../projects/ProjectCard";
import { useState } from "react";
import type { Project } from "../../../types/project";
import { ProjectDetailsModal } from "./ProjectDetailModel";

export function Projects() {
  const {
    data: rawProjects = [],
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useProjects();
  const { data: profile } = usePublicProfile();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Defensive client-side filter + order preservation (backend GET /projects already filters PUBLISHED)
  const projects = rawProjects
    .filter((p) => p.status !== "DRAFT")
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const githubReposUrl = profile?.githubUrl
    ? `${profile.githubUrl.replace(/\/$/, "")}?tab=repositories`
    : "https://github.com/tiago3milio?tab=repositories";

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 lg:py-32 relative px-4 sm:px-6 md:px-12 lg:px-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,211,238,0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 sm:mb-20"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-cyan-400 font-mono text-sm">03.</span>
            <div className="h-px bg-gradient-to-r from-cyan-500/50 to-transparent flex-1" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-bold mb-6">
            Projetos em{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">
              Destaque
            </span>
          </h2>
          <p className="text-gray-400 text-base max-w-2xl">
            Uma seleção cuidadosa dos meus trabalhos mais recentes, demonstrando
            expertise em diferentes tecnologias e abordagens
          </p>
        </motion.div>

        {isLoading ? (
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            role="status"
            aria-label="A carregar projetos"
          >
            {[0, 1, 2].map((skeleton) => (
              <div
                key={skeleton}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"
              >
                <div className="h-48 w-full bg-white/10" />
                <div className="space-y-4 p-6">
                  <div className="h-5 w-2/3 rounded bg-white/10" />
                  <div className="space-y-2">
                    <div className="h-3.5 w-full rounded bg-white/10" />
                    <div className="h-3.5 w-4/5 rounded bg-white/10" />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-16 rounded-full bg-white/10" />
                    <div className="h-6 w-20 rounded-full bg-white/10" />
                    <div className="h-6 w-14 rounded-full bg-white/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center">
            <p className="text-sm text-red-300">
              Não foi possível carregar os projetos neste momento.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isFetching}
              onClick={() => refetch()}
              className="border-red-400/40 text-red-200 hover:bg-red-500/10 hover:border-red-400"
            >
              <RefreshCw
                className={`w-4 h-4 ${isFetching ? "animate-spin" : ""}`}
              />
              {isFetching ? "A tentar novamente..." : "Tentar novamente"}
            </Button>
          </div>
        ) : projects.length === 0 ? (
          <div className="flex min-h-48 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] p-8 text-center">
            <p className="text-sm text-slate-300">
              Nenhum projeto publicado de momento.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenDetails={(p) => setSelectedProject(p)}
              />
            ))}
          </div>
        )}

        <ProjectDetailsModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6 font-mono text-sm">
            // Mais projetos disponíveis no GitHub
          </p>
          <Button
            variant="outline"
            size="lg"
            className="border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-400 group"
            asChild
          >
            <a href={githubReposUrl} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              Ver Todos os Projetos
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
