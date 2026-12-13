import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createSkillCategory,
  deleteSkillCategory,
  getSkillsSection,
  reorderSkillCategories,
  updateSkillCategory,
  updateSkillSection,
} from "../api/skills";
import type {
  CreateSkillCategoryDTO,
  SkillCategory,
  SkillsSection,
  UpdateSkillCategoryDTO,
  UpdateSkillSectionDTO,
} from "../types/skills";

export const SKILLS_QUERY_KEY = ["skills"] as const;

export function useSkills() {
  return useQuery({
    queryKey: SKILLS_QUERY_KEY,
    queryFn: getSkillsSection,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
}

export function useSkillMutations() {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: SKILLS_QUERY_KEY });
  };

  const updateSection = useMutation({
    mutationFn: (payload: UpdateSkillSectionDTO) => updateSkillSection(payload),
    onSuccess: (updated) => {
      queryClient.setQueryData(SKILLS_QUERY_KEY, updated);
    },
  });

  const createCategory = useMutation({
    mutationFn: (payload: CreateSkillCategoryDTO) =>
      createSkillCategory(payload),
    onSuccess: invalidate,
  });

  const updateCategory = useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateSkillCategoryDTO;
    }) => updateSkillCategory(id, payload),
    onMutate: async ({ id, payload }) => {
      await queryClient.cancelQueries({ queryKey: SKILLS_QUERY_KEY });
      const previous = queryClient.getQueryData<SkillsSection>(SKILLS_QUERY_KEY);

      if (previous) {
        queryClient.setQueryData<SkillsSection>(SKILLS_QUERY_KEY, {
          ...previous,
          categories: previous.categories.map((cat) =>
            cat.id === id ? { ...cat, ...payload } : cat,
          ),
        });
      }

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(SKILLS_QUERY_KEY, context.previous);
      }
    },
    onSettled: invalidate,
  });

  const removeCategory = useMutation({
    mutationFn: (id: string) => deleteSkillCategory(id),
    onSuccess: invalidate,
  });

  const reorderCategories = useMutation({
    mutationFn: (orderedIds: string[]) => reorderSkillCategories(orderedIds),
    onMutate: async (orderedIds) => {
      await queryClient.cancelQueries({ queryKey: SKILLS_QUERY_KEY });
      const previous = queryClient.getQueryData<SkillsSection>(SKILLS_QUERY_KEY);

      if (previous) {
        const map = new Map(previous.categories.map((cat) => [cat.id, cat]));
        const optimisticCategories = orderedIds
          .map((id, index) => {
            const cat = map.get(id);
            return cat ? { ...cat, order: index } : null;
          })
          .filter((item): item is SkillCategory => item !== null);

        queryClient.setQueryData<SkillsSection>(SKILLS_QUERY_KEY, {
          ...previous,
          categories: optimisticCategories,
        });
      }

      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(SKILLS_QUERY_KEY, context.previous);
      }
    },
    onSettled: invalidate,
  });

  return {
    updateSection,
    createCategory,
    updateCategory,
    removeCategory,
    reorderCategories,
  };
}
