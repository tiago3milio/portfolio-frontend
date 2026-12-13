import type {
  CreateSkillCategoryDTO,
  SkillCategory,
  SkillsSection,
  UpdateSkillCategoryDTO,
  UpdateSkillSectionDTO,
} from "../types/skills";
import { api } from "./axios";

export async function getSkillsSection(): Promise<SkillsSection> {
  const { data } = await api.get<SkillsSection>("/skills");
  return data;
}

export async function updateSkillSection(
  payload: UpdateSkillSectionDTO,
): Promise<SkillsSection> {
  const { data } = await api.patch<SkillsSection>("/skills/section", payload);
  return data;
}

export async function createSkillCategory(
  payload: CreateSkillCategoryDTO,
): Promise<SkillCategory> {
  const { data } = await api.post<SkillCategory>("/skills/categories", payload);
  return data;
}

export async function updateSkillCategory(
  id: string,
  payload: UpdateSkillCategoryDTO,
): Promise<SkillCategory> {
  const { data } = await api.patch<SkillCategory>(
    `/skills/categories/${id}`,
    payload,
  );
  return data;
}

export async function deleteSkillCategory(id: string): Promise<void> {
  await api.delete(`/skills/categories/${id}`);
}

export async function reorderSkillCategories(
  orderedIds: string[],
): Promise<SkillCategory[]> {
  const { data } = await api.patch<SkillCategory[]>(
    "/skills/categories/reorder",
    { orderedIds },
  );
  return data;
}
