import { Router } from "express";
import { Register, Login, refreshToken, Logout } from "./auth.controller.js";
import { uploadCV } from "../../middlewares/upload.js";
import { validateRequest } from "../../middlewares/validate-request.js";
import { registerSchema, loginSchema } from "./auth.schemas.js";

const router = Router();

router.post("/register", uploadCV.single("cv"), validateRequest(registerSchema), Register);
router.post("/login", validateRequest(loginSchema), Login);
router.post("/refresh-token", refreshToken);
router.post("/logout", Logout);

export default router;
