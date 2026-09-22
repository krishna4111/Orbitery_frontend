import z from "zod";

export const teamInviteSchema = z.object({
  email: z.string().min(1, "email is required").email(),
  role: z.enum(["admin", "agent", "client"], { message: "Invalid role" }),
});
