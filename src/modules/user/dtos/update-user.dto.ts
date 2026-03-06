import { z } from "zod";

export const UpdateUserSchema = z
  .object({
    email: z.email({ message: "Invalid email format" }).optional(),
    name: z
      .string({ error: "Name must be a string" })
      .min(2, { message: "Name must be at least 2 characters long" })
      .optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

export type UpdateUserDto = z.infer<typeof UpdateUserSchema>;
