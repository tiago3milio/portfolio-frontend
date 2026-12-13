import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProject,
  deleteProject,
  getAdminProjects,
  getProjects,
  removeProjectThumbnail,
  reorderProjects,
  updateProject,
  uploadProjectThumbnail,
} from "../api/projects";
import type { CreateProjectDTO, Project, UpdateProjectDTO } from "../types/project";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
}

export function useAdminProjects() {
  return useQuery({
    queryKey: ["admin-projects"],
    queryFn: getAdminProjects,
  });
}

export function useProjectMutations() {
  const queryClient = useQueryClient();

  const invalidateAll = () => {
    queryClient.invalidateQueries({ queryKey: ["projects"] });
    queryClient.invalidateQueries({ queryKey: ["admin-projects"] });
  };

  const create = useMutation({
    mutationFn: (project: CreateProjectDTO) => createProject(project),
    onSuccess: invalidateAll,
  });

  const update = useMutation({
    mutationFn: ({ id, project }: { id: string; project: UpdateProjectDTO }) =>
      updateProject(id, project),
    onSuccess: invalidateAll,
  });

  const reorder = useMutation({
    mutationFn: (orderedIds: string[]) => reorderProjects(orderedIds),
    onMutate: async (orderedIds) => {
      await queryClient.cancelQueries({ queryKey: ["admin-projects"] });
      const previous = queryClient.getQueryData<Project[]>(["admin-projects"]);

      if (previous) {
        const map = new Map(previous.map((p) => [p.id, p]));
        const optimistic = orderedIds
          .map((id, index) => {
            const item = map.get(id);
            return item ? { ...item, order: index } : null;
          })
          .filter((item): item is Project => item !== null);
        queryClient.setQueryData(["admin-projects"], optimistic);
      }

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(["admin-projects"], context.previous);
      }
    },
    onSettled: invalidateAll,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: invalidateAll,
  });

  const removeThumbnail = useMutation({
    mutationFn: (id: string) => removeProjectThumbnail(id),
    onSuccess: invalidateAll,
  });

  const upload = useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      uploadProjectThumbnail(id, file),
    onSuccess: invalidateAll,
  });

  return { create, update, reorder, remove, upload, removeThumbnail };
}
