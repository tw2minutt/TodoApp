    import { Router } from "express";
    import { loginController, registerController } from "../controllers/auth.controller";
    import { authMiddleware } from "../middleware/auth.middleware";
    import { getMeController } from "../controllers/auth.controller";

    const router = Router();

    router.post("/register", registerController);
    router.post("/login", loginController);
    router.get("/me", authMiddleware, getMeController);

    export default router;