export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SkillsSection {
  subtitle: string;
  footerNote: string;
  updatedAt?: string;
  categories: SkillCategory[];
}

export interface UpdateSkillSectionDTO {
  subtitle: string;
  footerNote: string;
}

export interface CreateSkillCategoryDTO {
  title: string;
  skills: string[];
}

export interface UpdateSkillCategoryDTO {
  title?: string;
  skills?: string[];
}
