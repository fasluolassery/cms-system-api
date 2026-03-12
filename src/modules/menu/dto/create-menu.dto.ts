import { z } from "zod";
import { MenuLocation } from "@prisma/client";

export const CreateMenuItemSchema = z.object({
  label: z.string().min(1, "Label is required"),
  sortOrder: z.number().int().min(0),
  isActive: z.boolean().default(true),
  openInNewTab: z.boolean().default(false),
  icon: z.string().optional(),
  pageId: z.string().uuid("Invalid page ID").optional(),
  externalUrl: z.string().url("Invalid external URL").optional(),
  parentId: z.string().uuid("Invalid parent ID").optional(),
});

export const CreateMenuSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(100, "Name cannot exceed 100 characters"),
  location: z.nativeEnum(MenuLocation).optional().default(MenuLocation.Primary),
  isActive: z.boolean().default(true),
  items: z.array(CreateMenuItemSchema).min(1, "At least one menu item is required"),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type CreateMenuItemDto = z.infer<typeof CreateMenuItemSchema>;
