import express from "express";
import cors from "cors";
import hemlet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes";

//Importaremos rutas aquí  más adelante
// import userRoutes from "./routes/user.routes";

const app = express();

// --Middlewares globales--

app.use(express.json());
app.use(cors());
app.use(hemlet());
app.use(morgan("dev"));


// --Rutas--

app.get("/health", (req, res) => { res.json({ status: "ok", uptime : process.uptime() });});


/// app.use("/api/users", userRoutes); // Ejemplo de ruta para usuarios
app.use('/api/auth', authRoutes); // Rutas de autenticación

export default app;
