import { z } from "zod";

export interface MenuItemDto {
  id: string;
  menuId: string;
  parentId: string | null;
  pageId: string | null;
  label: string;
  externalUrl: string | null;
  icon: string | null;
  sortOrder: number;
  isActive: boolean;
  openInNewTab: boolean;
  createdBy: string;
  updatedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
  page: { slug: string } | null;
  children: MenuItemDto[];
}

export const MenuItemDtoSchema: z.ZodType<MenuItemDto> = z.lazy(() =>
  z.object({
    id: z.string().uuid(),
    menuId: z.string().uuid(),
    parentId: z.string().uuid().nullable(),
    pageId: z.string().uuid().nullable(),
    label: z.string(),
    externalUrl: z.string().nullable(),
    icon: z.string().nullable(),
    sortOrder: z.number().int(),
    isActive: z.boolean(),
    openInNewTab: z.boolean(),
    createdBy: z.string(),
    updatedBy: z.string().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    page: z.object({ slug: z.string() }).nullable(),
    children: z.array(MenuItemDtoSchema),
  }),
);

export interface MenuDto {
  id: string;
  name: string;
  location: string;
  isActive: boolean;
  createdBy: string;
  updatedBy: string | null;
  createdAt: Date;
  updatedAt: Date;
  items: MenuItemDto[];
}

export const MenuDtoSchema: z.ZodType<MenuDto> = z.object({
  id: z.string().uuid(),
  name: z.string(),
  location: z.string(),
  isActive: z.boolean(),
  createdBy: z.string(),
  updatedBy: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
  items: z.array(MenuItemDtoSchema),
});

export const MenuIdParamsSchema = z.object({
  id: z.string().uuid(),
});
