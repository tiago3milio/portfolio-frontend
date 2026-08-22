import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createProject,
  deleteProject,
  getProjects,
  removeProjectThumbnail,
  updateProject,
  uploadProjectThumbnail,
} from "../api/projects";
import type { CreateProjectDTO, UpdateProjectDTO } from "../types/project";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: getProjects,
  });
}

export function useProjectMutations() {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: (project: CreateProjectDTO) => createProject(project),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });

  const update = useMutation({
    mutationFn: ({ id, project }: { id: string; project: UpdateProjectDTO }) =>
      updateProject(id, project),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteProject(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      }),
  });

  const removeThumbnail = useMutation({
    mutationFn: (id: string) => removeProjectThumbnail(id),
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      }),
  });

  const upload = useMutation({
    mutationFn: ({ id, file }: { id: string; file: File }) =>
      uploadProjectThumbnail(id, file),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });

  return { create, update, remove, upload, removeThumbnail };
}
