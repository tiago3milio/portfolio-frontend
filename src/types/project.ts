export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  gitHubUrl: string;
  demoUrl: string;
  thumbnail: string;
  featured: boolean;
  technologies: string[];
  createdAt: string;
  updatedAt: string;
};

export type CreateProjectDTO = {
  id?:string;
  title: string;
  slug: string;
  description: string;
  content: string;
  gitHubUrl: string;
  demoUrl: string;
  featured: boolean;
  technologies: string[];
};

export type UpdateProjectDTO = Partial<CreateProjectDTO>;