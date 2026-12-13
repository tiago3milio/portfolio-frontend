import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  GripVertical,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import { useSearchParams } from "react-router";
import { toast } from "sonner";
import ProjectModal from "../../components/projects/ProjectModal";
import { ProjectDetailsModal } from "../../components/projects/ProjectDetailModel";
import {
  useAdminProjects,
  useProjectMutations,
} from "../../../hooks/useProjects";
import { Button } from "../../components/ui/button";
import type {
  CreateProjectDTO,
  Project,
  ProjectStatus,
} from "../../../types/project";

type ProjectFormData = Omit<CreateProjectDTO, "technologies"> & {
  technologies: string | string[];
  thumbnail?: FileList | File;
};

type FilterTab = "ALL" | "PUBLISHED" | "DRAFT" | "FEATURED";

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedProjectDetails, setSelectedProjectDetails] =
    useState<Project | null>(null);

  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [search, setSearch] = useState("");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const { data: projects = [], isLoading, isError } = useAdminProjects();
  const { create, update, reorder, remove, upload } = useProjectMutations();

  // Derive deep-link modal state from URL query params (?new=1 or ?edit=<id>)
  const urlIsNew = searchParams.get("new") === "1";
  const urlEditId = searchParams.get("edit");
  const urlEditProject = useMemo(
    () => (urlEditId ? projects.find((p) => p.id === urlEditId) ?? null : null),
    [projects, urlEditId],
  );

  const effectiveModalOpen = modalOpen || urlIsNew || Boolean(urlEditProject);
  const effectiveSelectedProject = selectedProject ?? urlEditProject;

  const counts = useMemo(
    () => ({
      ALL: projects.length,
      PUBLISHED: projects.filter((p) => p.status === "PUBLISHED").length,
      DRAFT: projects.filter((p) => p.status === "DRAFT").length,
      FEATURED: projects.filter((p) => p.featured).length,
    }),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    return projects.filter((project) => {
      if (filter === "PUBLISHED" && project.status !== "PUBLISHED")
        return false;
      if (filter === "DRAFT" && project.status !== "DRAFT") return false;
      if (filter === "FEATURED" && !project.featured) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query))
      );
    });
  }, [projects, filter, search]);

  const canReorder = filter === "ALL" && search.trim() === "";

  // Submit (Create / Edit)
  const handleSubmitProject = async (formData: ProjectFormData) => {
    const { thumbnail, ...projectFields } = formData;

    let formattedTechnologies: string[] = [];
    if (Array.isArray(projectFields.technologies)) {
      formattedTechnologies = projectFields.technologies;
    } else if (typeof projectFields.technologies === "string") {
      formattedTechnologies = projectFields.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    }

    const formattedData: CreateProjectDTO = {
      title: projectFields.title,
      slug: projectFields.slug,
      description: projectFields.description,
      content: projectFields.content || null,
      gitHubUrl: projectFields.gitHubUrl || null,
      demoUrl: projectFields.demoUrl || null,
      featured: projectFields.featured,
      status: projectFields.status,
      technologies: formattedTechnologies,
    };

    let fileToUpload: File | undefined;
    if (typeof window !== "undefined" && thumbnail instanceof FileList) {
      fileToUpload = thumbnail[0];
    } else if (typeof window !== "undefined" && thumbnail instanceof File) {
      fileToUpload = thumbnail;
    }

    try {
      if (effectiveSelectedProject) {
        await update.mutateAsync({
          id: effectiveSelectedProject.id,
          project: formattedData,
        });
        if (fileToUpload) {
          await upload.mutateAsync({
            id: effectiveSelectedProject.id,
            file: fileToUpload,
          });
        }
        toast.success("Projeto atualizado com sucesso!");
      } else {
        const newProject = await create.mutateAsync(formattedData);
        if (newProject?.id && fileToUpload) {
          await upload.mutateAsync({ id: newProject.id, file: fileToUpload });
        }
        toast.success(
          formattedData.status === "DRAFT"
            ? "Rascunho criado com sucesso!"
            : "Projeto criado e publicado!",
        );
      }

      handleCloseModal();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao processar os dados.";
      toast.error("Erro ao guardar projeto", { description: errorMessage });
    }
  };

  // Toggle status (DRAFT <-> PUBLISHED)
  const handleToggleStatus = async (project: Project) => {
    const nextStatus: ProjectStatus =
      project.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";

    try {
      await update.mutateAsync({
        id: project.id,
        project: { status: nextStatus },
      });
      toast.success(
        nextStatus === "PUBLISHED"
          ? `"${project.title}" foi publicado no portfólio!`
          : `"${project.title}" movido para rascunhos.`,
      );
    } catch (error: unknown) {
      toast.error("Erro ao alterar estado", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  // Toggle featured
  const handleToggleFeatured = async (project: Project) => {
    const nextFeatured = !project.featured;
    try {
      await update.mutateAsync({
        id: project.id,
        project: { featured: nextFeatured },
      });
      toast.success(
        nextFeatured
          ? `"${project.title}" marcado como destaque!`
          : `"${project.title}" removido dos destaques.`,
      );
    } catch (error: unknown) {
      toast.error("Erro ao atualizar destaque", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  // Reorder helper
  const persistOrder = async (newList: Project[]) => {
    try {
      await reorder.mutateAsync(newList.map((p) => p.id));
      toast.success("Ordem dos projetos atualizada!");
    } catch (error: unknown) {
      toast.error("Erro ao reordenar projetos", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    if (!canReorder) return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const updated = [...projects];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);
    await persistOrder(updated);
  };

  const handleDropOn = async (targetId: string) => {
    if (!canReorder || !draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIndex = projects.findIndex((p) => p.id === draggedId);
    const toIndex = projects.findIndex((p) => p.id === targetId);
    setDraggedId(null);
    setDragOverId(null);

    if (fromIndex === -1 || toIndex === -1) return;

    const updated = [...projects];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    await persistOrder(updated);
  };

  // Delete project
  const handleDelete = async (project: Project) => {
    if (
      !confirm(
        `Tem a certeza que deseja eliminar permanentemente "${project.title}"?`,
      )
    ) {
      return;
    }

    try {
      await remove.mutateAsync(project.id);
      toast.success("Projeto eliminado com sucesso!");
    } catch (error: unknown) {
      toast.error("Erro ao eliminar projeto", {
        description: error instanceof Error ? error.message : undefined,
      });
    }
  };

  const handleEdit = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProject(null);
    if (searchParams.has("new") || searchParams.has("edit")) {
      setSearchParams({}, { replace: true });
    }
  };

  const isSubmitting = create.isPending || update.isPending || upload.isPending;

  const FILTER_TABS: { key: FilterTab; label: string }[] = [
    { key: "ALL", label: "Todos" },
    { key: "PUBLISHED", label: "Publicados" },
    { key: "DRAFT", label: "Rascunhos" },
    { key: "FEATURED", label: "Em destaque" },
  ];

  return (
    <section className="mx-auto w-full max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Gestão de Projetos
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Controle a visibilidade, destaques e a ordem exata de apresentação
            no portfólio público.
          </p>
        </div>

        <Button
          onClick={() => {
            setSelectedProject(null);
            setModalOpen(true);
          }}
          className="cursor-pointer bg-gradient-to-r from-violet-500 to-indigo-500 text-white shadow-lg shadow-violet-500/15 hover:from-violet-600 hover:to-indigo-600 sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Novo projeto
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#1e2230] bg-[#13161e] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-medium transition ${
                  active
                    ? "border border-violet-500/30 bg-violet-500/15 text-violet-300"
                    : "border border-transparent bg-[#181b26] text-slate-400 hover:text-slate-200"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-violet-500/25 text-violet-200"
                      : "bg-white/5 text-slate-500"
                  }`}
                >
                  {counts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar por título ou stack..."
            className="h-10 w-full rounded-xl border border-[#24293a] bg-[#0e1118] pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500/50 focus:ring-2 focus:ring-violet-500/15"
          />
        </div>
      </div>

      {/* Reorder hint */}
      {projects.length > 1 && (
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {canReorder
              ? "Arraste os cartões ou utilize os botões ↑ / ↓ para alterar a ordem no portfólio público."
              : 'Limpe o filtro e a pesquisa ("Todos") para reordenar projetos.'}
          </span>
          {reorder.isPending && (
            <span className="text-violet-400">A guardar nova ordem...</span>
          )}
        </div>
      )}

      {/* Loading / Error */}
      {isLoading && (
        <div className="space-y-3">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="h-28 animate-pulse rounded-2xl border border-[#1e2230] bg-[#13161e]"
            />
          ))}
        </div>
      )}

      {isError && (
        <div className="rounded-2xl border border-red-500/25 bg-red-500/10 p-6 text-sm text-red-300">
          Não foi possível carregar os projetos. Tente recarregar a página.
        </div>
      )}

      {/* Project list */}
      {!isLoading && !isError && filteredProjects.length > 0 && (
        <div className="space-y-3">
          {filteredProjects.map((project, index) => {
            const isDragging = draggedId === project.id;
            const isDragOver = dragOverId === project.id && draggedId !== project.id;

            return (
              <div
                key={project.id}
                draggable={canReorder}
                onDragStart={() => canReorder && setDraggedId(project.id)}
                onDragOver={(e) => {
                  if (!canReorder) return;
                  e.preventDefault();
                  setDragOverId(project.id);
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  void handleDropOn(project.id);
                }}
                onDragEnd={() => {
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                className={`group flex flex-col gap-4 rounded-2xl border bg-[#13161e] p-4 transition lg:flex-row lg:items-center ${
                  isDragOver
                    ? "border-violet-400 bg-violet-500/10"
                    : "border-[#1e2230] hover:border-violet-500/30"
                } ${isDragging ? "opacity-50" : "opacity-100"}`}
              >
                {/* Order controls & Drag handle */}
                <div className="flex items-center gap-2 self-start lg:flex-col lg:self-center">
                  <div
                    title={canReorder ? "Arrastar para reordenar" : undefined}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 ${
                      canReorder
                        ? "cursor-grab hover:bg-white/5 hover:text-slate-300 active:cursor-grabbing"
                        : "cursor-not-allowed opacity-40"
                    }`}
                  >
                    <GripVertical className="h-4 w-4" />
                  </div>

                  <span className="rounded-md bg-[#181c28] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                    #{index + 1}
                  </span>

                  <div className="flex items-center gap-1 lg:flex-col">
                    <button
                      type="button"
                      disabled={!canReorder || index === 0 || reorder.isPending}
                      onClick={() => handleMove(index, "up")}
                      title="Mover para cima"
                      aria-label={`Mover ${project.title} para cima`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#24293a] bg-[#181c28] text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={
                        !canReorder ||
                        index === filteredProjects.length - 1 ||
                        reorder.isPending
                      }
                      onClick={() => handleMove(index, "down")}
                      title="Mover para baixo"
                      aria-label={`Mover ${project.title} para baixo`}
                      className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#24293a] bg-[#181c28] text-slate-300 transition hover:border-violet-500/40 hover:bg-violet-500/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Thumbnail */}
                <div className="h-36 w-full shrink-0 overflow-hidden rounded-xl border border-[#1e2230] bg-[#0e1118] sm:h-28 sm:w-44">
                  {project.thumbnail ? (
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-slate-600">
                      <FolderKanban className="h-6 w-6" />
                      <span className="text-[10px]">Sem imagem</span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="truncate text-base font-semibold text-white">
                      {project.title}
                    </h3>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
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
                      <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-medium text-violet-300">
                        <Star className="h-3 w-3 fill-violet-400 text-violet-400" />
                        Destaque
                      </span>
                    )}
                  </div>

                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  {Array.isArray(project.technologies) &&
                    project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#24293a] bg-[#181c28] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center gap-2 border-t border-[#1e2230] pt-3 lg:w-auto lg:shrink-0 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={update.isPending}
                      onClick={() => handleToggleStatus(project)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        project.status === "PUBLISHED"
                          ? "border-amber-500/25 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20"
                          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                      }`}
                    >
                      {project.status === "PUBLISHED" ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          Passar a rascunho
                        </>
                      ) : (
                        <>
                          <Globe className="h-3.5 w-3.5" />
                          Publicar
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={update.isPending}
                      onClick={() => handleToggleFeatured(project)}
                      title={
                        project.featured
                          ? "Remover dos destaques"
                          : "Marcar como destaque"
                      }
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
                        project.featured
                          ? "border-violet-500/40 bg-violet-500/20 text-violet-200 hover:bg-violet-500/30"
                          : "border-[#262b3d] bg-[#181c28] text-slate-400 hover:border-violet-500/30 hover:text-violet-300"
                      }`}
                    >
                      <Star
                        className={`h-3.5 w-3.5 ${
                          project.featured ? "fill-violet-400 text-violet-400" : ""
                        }`}
                      />
                      Destaque
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProjectDetails(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#262b3d] bg-[#181c28] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Pré-visualizar
                    </button>

                    <button
                      type="button"
                      onClick={() => handleEdit(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/15 px-3 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-violet-500/25 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </button>

                    <button
                      type="button"
                      disabled={remove.isPending}
                      onClick={() => handleDelete(project)}
                      aria-label={`Eliminar ${project.title}`}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/20 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && filteredProjects.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#262b3d] bg-[#13161e]/60 px-6 py-16 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
            <FolderKanban className="h-6 w-6" />
          </div>
          <p className="mt-4 text-sm font-medium text-slate-200">
            {projects.length === 0
              ? "Ainda não existem projetos."
              : "Nenhum projeto encontrado para este filtro."}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {projects.length === 0
              ? "Crie o primeiro projeto para começar a preencher o seu portfólio."
              : "Experimente limpar a pesquisa ou selecionar outra aba."}
          </p>
          {projects.length === 0 && (
            <Button
              onClick={() => {
                setSelectedProject(null);
                setModalOpen(true);
              }}
              className="mt-5 cursor-pointer bg-gradient-to-r from-violet-500 to-indigo-500 text-white hover:from-violet-600 hover:to-indigo-600"
            >
              <Plus className="mr-2 h-4 w-4" />
              Criar primeiro projeto
            </Button>
          )}
        </div>
      )}

      {/* Modal Criar / Editar */}
      <ProjectModal
        open={effectiveModalOpen}
        initialData={effectiveSelectedProject}
        isSubmitting={isSubmitting}
        onClose={handleCloseModal}
        onSubmit={handleSubmitProject}
      />

      {/* Modal Pré-visualizar / Detalhes */}
      <ProjectDetailsModal
        project={selectedProjectDetails}
        isOpen={!!selectedProjectDetails}
        onClose={() => setSelectedProjectDetails(null)}
      />
    </section>
  );
}
