import authRouter from "../modules/auth/auth.routes.js"
import ticketRouter from "../modules/tickets/ticket.routes.js";
import { Router } from "express";

const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/ticket",ticketRouter);

export default apiRouter;