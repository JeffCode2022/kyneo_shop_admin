import { z } from "zod";

// Schema de registro — define las reglas de validación
export const registerSchema = z.object({
    email: z
        .string({ error: "El email es obligatorio" })
        .email("El formato del email no es válido"),
    password: z
        .string({ error: "La contraseña es obligatoria" })
        .min(6, "La contraseña debe tener al menos 6 caracteres")
        .max(50, "La contraseña no puede exceder 50 caracteres"),
    fullName: z
        .string()
        .min(2, "El nombre debe tener al menos 2 caracteres")
        .max(100, "El nombre no puede exceder 100 caracteres")
        .optional(),
});

// Schema de login
export const loginSchema = z.object({
    email: z
        .string({ error: "El email es obligatorio" })
        .email("El formato del email no es válido"),
    password: z
        .string({ error: "La contraseña es obligatoria" })
        .min(1, "La contraseña es obligatoria"),
});

// Tipos inferidos desde los schemas — reemplaza las interfaces manuales
export type RegisterDto = z.infer<typeof registerSchema>;
export type LoginDto = z.infer<typeof loginSchema>;
