import authRouter from "../modules/auth/auth.routes.js"
import { Router } from "express";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);

export default apiRouter;