import Router from "express";
import {createTicket, getMyTicket, getTicketById, getAllTicket} from "./ticket.controllers.js";
import {createTicketSchema} from "./ticket.shemas.js";
import {authenticate} from "./ticket.middleware.js";
import { validateRequest } from "../../middlewares/validate-request.js";


const ticketRouter = Router();
ticketRouter.get("/", authenticate, getMyTicket);
ticketRouter.get('/all', authenticate, getAllTicket);
ticketRouter.get('/:id', authenticate,getTicketById);
ticketRouter.post("/", authenticate, createTicket, validateRequest(createTicketSchema));

export default ticketRouter;