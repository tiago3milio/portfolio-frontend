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
    .union([z.string(), z.array(z.string())])
    .refine(
      (val) => (Array.isArray(val) ? val.length > 0 : val.trim().length > 0),
      "Adicione pelo menos uma tecnologia.",
    ),

  thumbnail: z
    .custom<FileList>()
    .optional()
    .refine(
      (files) => !files || files.length === 0 || files[0].size <= 5 * 1024 * 1024,
      "A imagem deve ter no máximo 5MB.",
    )
    .refine(
      (files) =>
        !files ||
        files.length === 0 ||
        ["image/jpeg", "image/png", "image/webp"].includes(files[0].type),
      "A imagem deve ser JPG, PNG ou WebP.",
    ),

  featured: z.boolean(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
});

export type ProjectFormData = z.infer<typeof projectSchema>;
