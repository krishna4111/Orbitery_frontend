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
