import {z} from "zod"

export const updateProfileSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  email: z.email("E-mail inválido"),
});

export type UpdateProfileDTO = z.infer<typeof updateProfileSchema>;