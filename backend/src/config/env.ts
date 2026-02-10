import dotenv from "dotenv";
import type { SignOptions } from "jsonwebtoken";
dotenv.config();

// Valida que una variable de entorno exista y la retorna
function getEnvVar(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`❌ Variable de entorno "${name}" no está definida. Revisa tu archivo .env`);
    }
    return value;
}

// Todas las variables de entorno centralizadas y validadas
export const envs = {
    PORT: Number(process.env.PORT) || 3000,
    NODE_ENV: process.env.NODE_ENV || "development",
    DATABASE_URL: getEnvVar("DATABASE_URL"),
    JWT_SECRET_KEY: getEnvVar("JWT_SECRET_KEY"),
    JWT_EXPIRES_IN: (process.env.JWT_EXPIRES_IN || "1h") as SignOptions["expiresIn"],
} as const;
