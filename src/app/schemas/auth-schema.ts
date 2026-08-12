import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Introduza um email válido.")
    .min(1, "Introduza o seu email."),

  password: z
    .string()
    .min(1, "Introduza a sua palavra-passe."),

  rememberMe: z.boolean().optional(),
});

export type LoginSchemaDTO = z.infer<typeof loginSchema>;