import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";

// Middleware global que atrapa TODOS los errores de la app
// Va al final de app.ts, después de todas las rutas
export const errorHandler = (err: Error, _req: Request, res: Response, _next: NextFunction) => {

    // Si es un error nuestro (AppError), usamos su statusCode
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message,
        });
    }

    // Si es un error inesperado, logeamos y devolvemos 500
    console.error("❌ Error no controlado:", err);
    return res.status(500).json({
        message: "Error interno del servidor",
    });
};
