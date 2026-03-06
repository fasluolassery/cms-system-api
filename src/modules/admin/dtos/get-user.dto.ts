import z from "zod";

export const GetUserByIdParamsSchema = z.object({
  id: z.uuid({ error: "Invalid user ID format" }),
});
