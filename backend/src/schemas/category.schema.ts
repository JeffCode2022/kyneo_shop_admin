import {z} from "zod";      

export const createCategorySchema = z.object({

        name: z.string().min(3, "El nombre de la categoría debe tener al menos 3 caracteres").max(100, "El nombre de la categoría no puede exceder 50 caracteres"),
        image : z.string().url("La imagen debe ser una URL válida").optional(),
        description: z.string().optional(),
        parentId: z.string().uuid("El ID del padre debe ser un UUID válido").optional()
    
});

export const updateCategorySchema = z.object({
   
        name : z.string().min(2).max(100).optional(),
        image: z.string().url().optional(),
        description : z.string().optional(),
        parentId : z.string().uuid().optional().nullable(),
        isActive : z.boolean().optional()
    
});

export type CreateCategoryDto = z.infer<typeof createCategorySchema>;
export type UpdateCategoryDto = z.infer<typeof updateCategorySchema>;
