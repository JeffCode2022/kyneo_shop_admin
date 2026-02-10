import { Request, Response, NextFunction } from "express";
import { z, type ZodType } from "zod";

// Middleware reutilizable: valida req.body contra cualquier schema de Zod
export const validate = (schema: ZodType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            // Formatea los errores de Zod en un objeto legible por campo
            const formatted = z.treeifyError(result.error);
            
            return res.status(400).json({
                message: "Error de validación",
                errors: formatted,
            });
        }

        // Reemplaza req.body con los datos ya validados y tipados
        req.body = result.data;
        next();
    };
};
