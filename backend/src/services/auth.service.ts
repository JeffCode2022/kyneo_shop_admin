import {prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { envs } from "../config/env";
import { ConflictError, UnauthorizedError } from "../utils/errors";
import type { RegisterDto, LoginDto } from "../schemas/auth.schema";

export class AuthService{
    // Registrar in nuevo usuario
    static async registerUser (data: RegisterDto){
        const {email, password, fullName} = data;

        //1. Verificar si el usuario ya existe
        const existingUser = await prisma.user.findUnique({where: {email}});
        if (existingUser){
            throw new ConflictError("El usuario ya existe");
        }

        //2. Hashear la contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Crear el usuario en la base de datos
        const newUser = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                fullName,
            },

            select :{
                id: true,
                email:true,
                fullName:true,
                createdAt:true,

            }
        });
        return newUser;
    }
    
    static async loginUser(credentials: LoginDto){

        const {email, password} = credentials;

        //1. Verificar si el usuario existe
        const user = await prisma.user.findUnique({where: {email}});
        if (!user){
            throw new UnauthorizedError("Credenciales inválidas");
        }

        //2. Verificar la contraseña
        const isPasswordValid = await bcrypt.compare(password,user.password);
        if (!isPasswordValid){
            throw new UnauthorizedError("Credenciales inválidas");
        }

        //3. Generar un token JWT
        //Payload: Datos que viajan DENTRO del token (no poner password aquí)
        const token = jwt.sign(
            {userId: user.id, email: user.email, role : user.role},
            envs.JWT_SECRET_KEY,
            {expiresIn: envs.JWT_EXPIRES_IN}
        );

        return {
            user:{
                id:user.id,
                email: user.email,
                fullName: user.fullName,
            },
            token
        };




    }


}

