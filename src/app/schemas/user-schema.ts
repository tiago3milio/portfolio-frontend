import { z } from "zod";

const optionalUrl = z
  .union([z.string().url("Introduza uma URL válida."), z.literal("")])
  .optional();

const optionalEmail = z
  .union([z.email("E-mail inválido."), z.literal("")])
  .optional();

export const updateProfileSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  email: z.email("E-mail inválido"),
  headline: z.string().max(120, "Máximo de 120 caracteres").optional(),
  bio: z.string().max(600, "Máximo de 600 caracteres").optional(),
  about: z.string().max(4000, "Máximo de 4000 caracteres").optional(),
  availabilityActive: z.boolean().optional(),
  availabilityLabel: z.string().max(120, "Máximo de 120 caracteres").optional(),
  githubUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  contactEmail: optionalEmail,
  phone: z.string().max(40, "Máximo de 40 caracteres").optional(),
  location: z.string().max(100, "Máximo de 100 caracteres").optional(),
  cvUrl: optionalUrl,
  techStack: z.array(z.string().min(1)).optional(),
});

export type UpdateProfileDTO = z.infer<typeof updateProfileSchema>;
