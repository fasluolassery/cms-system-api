import type { Menu, MenuItem, Prisma } from "@prisma/client";

export interface IMenuRepository {
  createMenu(data: Prisma.MenuCreateInput): Promise<Menu>;
  findMenuById(id: string): Promise<Menu | null>;
  findMenuWithItemsById(id: string): Promise<(Menu & { items: MenuItem[] }) | null>;
  findMenus(filter?: Prisma.MenuWhereInput): Promise<Menu[]>;
  updateMenu(id: string, data: Prisma.MenuUpdateInput): Promise<Menu>;
  deleteMenu(id: string): Promise<void>;
}
