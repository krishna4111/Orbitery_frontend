import { z } from "zod";

export const singUpSchema = z.object({
  username: z
    .string()
    .min(1, "username is required")
    .min(3, "at least it should have 3 character"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("please enter a valid email"),

  password: z
    .string()
    .min(1, "password is required")
    .min(6, "password must be at least 6 character"),
});

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("please enter a valid email"),

  password: z
    .string()
    .min(1, "password is required")
    .min(6, "password must be at least 6 character"),
});
