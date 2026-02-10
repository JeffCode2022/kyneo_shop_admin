import {Request, Response } from "express";

import { AuthService } from "../services/auth.service";

export class AuthController {

    static async register (req: Request, res: Response){
        try {
            const user = await AuthService.registerUser(req.body);
            res.status(201).json(user);

        }catch (error: any) {
            console.error("❌ Error en register:", error);
            if (error.message === "El usuario ya existe"){
                res.status(409).json({ message: error.message });
            }else {

                res.status(500).json({ message: "Error interno del servidor" });
            }

        }
    }
}