export type ProjectStatus = "DRAFT" | "PUBLISHED";

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string | null;
  gitHubUrl: string | null;
  demoUrl: string | null;
  thumbnail: string | null;
  featured: boolean;
  status: ProjectStatus;
  order: number;
  technologies: string[];
  createdAt: string;
  updatedAt: string;
};

export type CreateProjectDTO = {
  id?: string;
  title: string;
  slug: string;
  description: string;
  content?: string | null;
  gitHubUrl?: string | null;
  demoUrl?: string | null;
  featured: boolean;
  status: ProjectStatus;
  order?: number;
  technologies: string[];
};

export type UpdateProjectDTO = Partial<CreateProjectDTO>;
