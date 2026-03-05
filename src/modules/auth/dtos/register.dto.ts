import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.email({
    error: "Invalid email format",
  }),
  password: z
    .string({ error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" }),
  name: z
    .string({ error: "Name is required" })
    .min(2, { message: "Name must be at least 2 characters long" }),
});

export type RegisterDto = z.infer<typeof RegisterSchema>;
