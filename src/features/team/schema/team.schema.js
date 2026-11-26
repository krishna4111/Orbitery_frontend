import z from "zod";

export const teamInviteSchema = z.object({
  email: z.string().min(1, "email is required").email(),
  role: z.enum(["admin", "agent", "client"], { message: "Invalid role" }),
});

export const inviteAcceptSchema = z.object({
  username: z.string().min(1, "username is required"),
  password: z
    .string()
    .min(1, "password is required")
    .min(8, "password must have 8 characters"),
});
