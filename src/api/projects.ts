import type {
  CreateProjectDTO,
  Project,
  UpdateProjectDTO,
} from "../types/project";
import { api } from "./axios";

export async function getProjects(): Promise<Project[]> {
  const { data } = await api.get<Project[]>("/projects");
  return data;
}

export async function getAdminProjects(): Promise<Project[]> {
  const { data } = await api.get<Project[]>("/projects/admin");
  return data;
}

export async function getProject(id: string): Promise<Project> {
  const { data } = await api.get<Project>(`/projects/${id}`);
  return data;
}

export async function createProject(
  project: CreateProjectDTO,
): Promise<Project> {
  const { data } = await api.post<Project>("/projects", project);
  return data;
}

export async function updateProject(
  id: string,
  project: UpdateProjectDTO,
): Promise<Project> {
  const { data } = await api.patch<Project>(`/projects/update/${id}`, project);
  return data;
}

export async function reorderProjects(orderedIds: string[]): Promise<Project[]> {
  const { data } = await api.patch<Project[]>("/projects/reorder", {
    orderedIds,
  });
  return data;
}

export async function deleteProject(id: string): Promise<void> {
  await api.delete(`/projects/delete/${id}`);
}

export async function uploadProjectThumbnail(id: string, file: File) {
  const formData = new FormData();
  formData.append("thumbnail", file);
  const { data } = await api.patch<Project>(`/projects/upload/${id}`, formData);
  return data;
}

export async function removeProjectThumbnail(id: string) {
  await api.delete(`/projects/remove/${id}`);
}
