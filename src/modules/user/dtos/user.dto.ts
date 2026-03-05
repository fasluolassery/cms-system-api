import z from "zod";

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string(),
  role: z.string(),
  isBlocked: z.boolean(),
  createdAt: z.date(),
});

export type UserDto = z.infer<typeof UserSchema>;
