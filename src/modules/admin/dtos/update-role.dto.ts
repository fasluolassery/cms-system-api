import { z } from "zod";

export const updateUserRoleDto = z.object({
  role: z.enum(["USER", "ADMIN"], {
    message: "Invalid role. Must be 'user' or 'admin'",
  }),
});

export type UpdateUserRoleDto = z.infer<typeof updateUserRoleDto>;
