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
  const { data } = await api.patch<Project>(`/projects/${id}`, project);

  return data;
}

export async function deleteProject(id: string): Promise<void> {
  await api.delete(`/projects/${id}`);
}
