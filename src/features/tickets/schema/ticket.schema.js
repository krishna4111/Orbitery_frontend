import { z } from "zod";

export const createTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .min(3, "Title should have min of 3 characters"),

  description: z.string().trim().optional(),

  assignedTo: z.string().optional(),

  clientId: z.string().optional(),

  status: z
    .enum(["backlog", "todo", "inprogress", "review", "closed"])
    .optional(),

  priority: z.enum(["low", "medium", "high"]).optional(),
});

export const sendMessageSchema = z.object({
  message: z
    .string()
    .min(1, "message is required to send")
    .min(2, "message should at least 2 letters"),
});
