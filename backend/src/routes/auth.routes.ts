import { Router }  from "express";
import { AuthController } from "../controllers/auth.controller";
import { AuthenticateToken, AuthRequest } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import { registerSchema, loginSchema } from "../schemas/auth.schema";

const router = Router();

router.post('/register', validate(registerSchema), AuthController.register);
router.post('/login', validate(loginSchema), AuthController.login);

// Rutas protegidas (ejemplo)
router.get('/profile', AuthenticateToken,(req: AuthRequest, res)=>{
    res.json({message: 'Bienvenido al area secreta', user: req.user});
})

export default router;



