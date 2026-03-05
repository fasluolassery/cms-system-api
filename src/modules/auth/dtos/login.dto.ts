import z from "zod";
import type { AuthUserDto } from "./auth.dto";

export const LoginSchema = z.object({
  email: z.email({ message: "Invalid email format" }),
  password: z
    .string({ error: "Password is required" })
    .min(6, { message: "Password must be at least 6 characters long" }),
});

export type LoginDto = z.infer<typeof LoginSchema>;

export interface LoginResult {
  user: AuthUserDto;
  accessToken: string;
  refreshToken: string;
}
