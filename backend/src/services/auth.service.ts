import {prisma } from "../lib/prisma";
import bcrypt from "bcryptjs";

export class AuthService{
    // Registrar in nuevo usuario
    static async registerUser (data:any){
        const {email, password, fullName} = data;

        //1. Verificar si el usuario ya existe
        const existingUser = await prisma.user.findUnique({where: {email}});
        if (existingUser){
            throw new Error("El usuario ya existe");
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
}

