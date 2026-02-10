import {Request, Response, NextFunction} from "express";
import { envs } from "../config/env";
import jwt from "jsonwebtoken";

interface JwtPayload {
    userId: string;
    email: string;
    role : string;
}


export interface AuthRequest extends Request {
    user?:JwtPayload;
}

export const AuthenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extrae el token del header

    if (!token) {
        return res.status(401).json({ error: "Acceso denegado, token no proporcionado" });
    }

    try {
        const verified = jwt.verify(token, envs.JWT_SECRET_KEY);
        req.user = verified as JwtPayload;
        next(); // Continúa al siguiente middleware o ruta
    } catch (error) {
        res.status(403).json({ error: "Token inválido o expirado" });
        
    }
}