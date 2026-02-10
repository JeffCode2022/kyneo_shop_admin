// Clase base para errores de la app — todos heredan de aquí
export class AppError extends Error {
    public readonly statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        // Esto mantiene el nombre de la clase en el stack trace
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

// 400 — Datos enviados por el cliente son inválidos
export class BadRequestError extends AppError {
    constructor(message = "Solicitud inválida") {
        super(message, 400);
    }
}

// 401 — No autenticado (no tiene token o es inválido)
export class UnauthorizedError extends AppError {
    constructor(message = "No autorizado") {
        super(message, 401);
    }
}

// 403 — Autenticado pero sin permisos
export class ForbiddenError extends AppError {
    constructor(message = "Acceso prohibido") {
        super(message, 403);
    }
}

// 404 — Recurso no encontrado
export class NotFoundError extends AppError {
    constructor(message = "Recurso no encontrado") {
        super(message, 404);
    }
}

// 409 — Conflicto (ejemplo: email ya registrado)
export class ConflictError extends AppError {
    constructor(message = "El recurso ya existe") {
        super(message, 409);
    }
}
