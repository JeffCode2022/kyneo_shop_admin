import { envs } from "./config/env";
import app from "./app";

app.listen(envs.PORT, ()=>{
    console.log(`✅ Servidor corriendo en http://localhost:${envs.PORT}`);
    console.log(`🚀 Modo: ${envs.NODE_ENV}`);
})