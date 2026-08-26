import { X, ExternalLink, Github } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import type { Project } from "../../../types/project";

interface ProjectDetailsModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetailsModal({ project, isOpen, onClose }: ProjectDetailsModalProps) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-slate-900 p-6 sm:p-8 shadow-2xl scrollbar-thin scrollbar-thumb-white/10">
        
        {/* Fechar */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Imagem de Capa */}
        {project.thumbnail && (
          <div className="mb-6 h-56 w-full overflow-hidden rounded-2xl border border-white/10">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        {/* Cabeçalho */}
        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          {project.title}
        </h2>

        {/* Tecnologias */}
        <div className="mt-3 flex flex-wrap gap-2">
          {Array.isArray(project.technologies) &&
            project.technologies.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="border-white/10 bg-white/5 text-gray-300"
              >
                <span className="font-mono text-xs">{tag}</span>
              </Badge>
            ))}
        </div>

        {/* Descrição Detalhada / Conteúdo */}
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300">
          <p className="font-medium text-slate-200">{project.description}</p>
          
          {project.content && (
            <div className="prose prose-invert border-t border-white/10 pt-4 text-slate-400 whitespace-pre-line">
              {project.content}
            </div>
          )}
        </div>

        {/* Links de Ação */}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
          {project.demoUrl && (
            <Button
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-medium hover:from-cyan-400 hover:to-blue-400"
              asChild
            >
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" /> Ver Projeto Live
              </a>
            </Button>
          )}

          {project.gitHubUrl && (
            <Button
              variant="outline"
              className="border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={project.gitHubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> Repositório GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}