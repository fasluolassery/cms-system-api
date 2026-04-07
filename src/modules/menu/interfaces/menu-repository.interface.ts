import type { Menu, MenuItem, Prisma } from "@prisma/client";
import type { MenuLocation } from "@prisma/client";

type MenuItemWithPage = MenuItem & { page: { slug: string } | null };
type MenuWithItems = Menu & { items: MenuItemWithPage[] };

export interface IMenuRepository {
  createMenu(data: Prisma.MenuCreateInput): Promise<Menu>;
  findMenuById(id: string): Promise<Menu | null>;
  findMenuWithItemsById(id: string): Promise<MenuWithItems | null>;
  findMenuWithItemsByLocation(location: MenuLocation): Promise<MenuWithItems | null>;
  findMenus(filter?: Prisma.MenuWhereInput): Promise<Menu[]>;
  updateMenu(id: string, data: Prisma.MenuUpdateInput): Promise<Menu>;
  deleteMenu(id: string): Promise<void>;
}
