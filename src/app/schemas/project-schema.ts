import { z } from "zod";

export const projectSchema = z.object({
  title: z
    .string()
    .min(1, "Introduza o título do projeto.")
    .min(3, "O título deve ter pelo menos 3 caracteres."),

  slug: z
    .string()
    .min(1, "O slug é obrigatório.")
    .min(3, "O slug deve ter pelo menos 3 caracteres."),

  description: z
    .string()
    .min(1, "Introduza a descrição do projeto.")
    .min(10, "A descrição deve ter pelo menos 10 caracteres."),

  content: z
    .string()
    .min(1, "Introduza o conteúdo do projeto.")
    .min(20, "O conteúdo deve ter pelo menos 20 caracteres."),

  gitHubUrl: z
    .string()
    .url("Introduza uma URL válida.")
    .or(z.literal("")),

  demoUrl: z
    .string()
    .url("Introduza uma URL válida.")
    .or(z.literal("")),

  technologies: z
    .string()
    .min(1, "Adicione pelo menos uma tecnologia."),

  featured: z.boolean(),
});

export type ProjectFormData = z.infer<typeof projectSchema>;