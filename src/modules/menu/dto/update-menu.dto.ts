import { z } from "zod";
import { MenuLocation } from "@prisma/client";
import { CreateMenuItemSchema } from "./create-menu.dto";

export const UpdateMenuItemSchema = CreateMenuItemSchema.partial().extend({
  id: z.string().uuid().optional(),
});

export const UpdateMenuSchema = z.object({
  name: z.string().min(3).max(100).optional(),
  location: z.nativeEnum(MenuLocation).optional(),
  isActive: z.boolean().optional(),
  items: z.array(UpdateMenuItemSchema).optional(),
});

export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type UpdateMenuItemDto = z.infer<typeof UpdateMenuItemSchema>;
