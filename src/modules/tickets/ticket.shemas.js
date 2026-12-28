import {z} from "zod"

export const createTicketSchema = z.object({
    subject: z.string().trim().min(1, "Subject is required").max(150)
        .max(150, "Subject can not exceed 150 characters"),

    description: z.string().trim().min(1, "Description is required")
        .max(2000, "Description can not exceed 2000 characters"),
});

export const createResponseSchema = z.object({
    message:z.string().trim().min(1, "Message is required"),
});

export const updateResponseSchema = z.object({
    status:z.enum(["Open", "In Progress", "Resolved"]),
});