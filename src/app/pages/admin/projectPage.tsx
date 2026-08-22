import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { ProjectCard } from "../../components/ProjectCard";
import ProjectModal from "../../components/ProjectModal";
import { useProjects, useProjectMutations } from "../../../hooks/useProjects";
import { Button } from "../../components/ui/button";
import type { CreateProjectDTO, Project } from "../../../types/project";

type ProjectFormData = Omit<CreateProjectDTO, "technologies"> & {
  technologies: string;
  thumbnail?: FileList | File;
};

export default function ProjectsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Hook da query de busca
  const { data: projects, isLoading, isError } = useProjects();

  // Custom hook com as mutations
  const { create, update, remove, upload, removeThumbnail } =
    useProjectMutations();

  // Handler para submeter (Criar ou Editar)
  const handleSubmitProject = async (formData: ProjectFormData) => {
    //Extraia o thumbnail para NÃO enviar no JSON do projeto
    const { thumbnail, ...projectFields } = formData;

    //Monte a DTO apenas com os campos de dados (sem o File do thumbnail)
    const formattedData: CreateProjectDTO = {
      title: projectFields.title,
      slug: projectFields.slug,
      description: projectFields.description,
      content: projectFields.content,
      gitHubUrl: projectFields.gitHubUrl,
      demoUrl: projectFields.demoUrl,
      featured: projectFields.featured,
      technologies: projectFields.technologies
        ? projectFields.technologies
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
    };

    //Trate a extração do ficheiro com segurança
    let fileToUpload: File | undefined = undefined;

    if (typeof window !== "undefined" && thumbnail instanceof FileList) {
      fileToUpload = thumbnail[0];
    } else if (typeof window !== "undefined" && thumbnail instanceof File) {
      fileToUpload = thumbnail;
    }

    try {
      if (selectedProject) {
        // --- EDIÇÃO ---
        await update.mutateAsync({
          id: selectedProject.id,
          project: formattedData,
        });

        if (fileToUpload) {
          await upload.mutateAsync({
            id: selectedProject.id,
            file: fileToUpload,
          });
        }

        toast.success("Projeto atualizado com sucesso!");
      } else {
        // --- CRIAÇÃO ---
        // Envia apenas os dados limpos sem o campo thumbnail no corpo da requisição JSON
        const newProject = await create.mutateAsync(formattedData);

        // Envia a imagem separadamente para a rota de upload do Fastify usando o ID gerado
        if (newProject?.id && fileToUpload) {
          await upload.mutateAsync({ id: newProject.id, file: fileToUpload });
        }

        toast.success("Projeto criado com sucesso!");
      }

      handleCloseModal();
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao processar os dados.";

      toast.error("Erro ao guardar projeto", {
        description: errorMessage,
      });
    }
  };

  // Handler para apagar
  const handleDelete = async (id: string) => {
    if (confirm("Tem a certeza que deseja eliminar este projeto?")) {
      await removeThumbnail.mutateAsync(id, {
        onSuccess: () => {
          toast.success("Imagem eliminada do servidor!");
        },
        onError: (error) => {
          toast.error("Erro ao eliminar imagem no servidor", {
            description: error.message,
          });
        },
      });

      await remove.mutateAsync(id, {
        onSuccess: () => {
          toast.success("Projeto eliminado com sucesso!");
        },
        onError: (error) => {
          toast.error("Erro ao eliminar projeto", {
            description: error.message,
          });
        },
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
  };

  const isSubmitting = create.isPending || update.isPending || upload.isPending;

  return (
    <section>
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-white">Projetos</h1>
        <Button
          onClick={() => {
            setSelectedProject(null);
            setModalOpen(true);
          }}
          className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-indigo-600 sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" />
          Novo projeto
        </Button>
      </div>

      {/* Estados de UI */}
      {isLoading && (
        <p className="mt-2 text-sm text-slate-500">A carregar projetos...</p>
      )}

      {isError && (
        <p className="mt-2 text-sm text-red-400">
          Não foi possível carregar os projetos.
        </p>
      )}

      {/* Lista de Projetos */}
      {!isLoading && !isError && projects && projects.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              admin
              onEdit={() => handleEdit(project)}
              onDelete={() => handleDelete(project.id)}
            />
          ))}
        </div>
      )}

      {/* Estado Vazio */}
      {!isLoading && !isError && (!projects || projects.length === 0) && (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center">
          <p className="text-sm text-slate-400">Ainda não existem projetos.</p>
          <Button
            onClick={() => {
              setSelectedProject(null);
              setModalOpen(true);
            }}
            className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-500"
          >
            Criar primeiro projeto
          </Button>
        </div>
      )}

      {/* Modal */}
      <ProjectModal
        open={modalOpen}
        initialData={selectedProject}
        isSubmitting={isSubmitting}
        onClose={handleCloseModal}
        onSubmit={handleSubmitProject}
      />
    </section>
  );
}
