import { z } from "zod";

export const skillSectionFormSchema = z.object({
  subtitle: z
    .string()
    .trim()
    .min(5, "O subtítulo deve ter pelo menos 5 caracteres.")
    .max(300, "O subtítulo pode ter no máximo 300 caracteres."),
  footerNote: z
    .string()
    .trim()
    .min(1, "A frase final é obrigatória.")
    .max(200, "A frase final pode ter no máximo 200 caracteres."),
});

export type SkillSectionFormData = z.infer<typeof skillSectionFormSchema>;
