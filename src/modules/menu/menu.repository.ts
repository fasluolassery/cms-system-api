import { inject, injectable } from "inversify";
import type { Menu, MenuItem, Prisma, PrismaClient } from "@prisma/client";
import { TYPES } from "../../constants";
import type { IMenuRepository } from "./interfaces";

@injectable()
export class MenuRepository implements IMenuRepository {
  constructor(@inject(TYPES.PrismaService) private readonly prisma: PrismaClient) {}

  async createMenu(data: Prisma.MenuCreateInput): Promise<Menu> {
    return this.prisma.menu.create({ data });
  }

  async findMenuById(id: string): Promise<Menu | null> {
    return this.prisma.menu.findUnique({ where: { id } });
  }

  async findMenuWithItemsById(id: string): Promise<(Menu & { items: MenuItem[] }) | null> {
    return this.prisma.menu.findUnique({
      where: { id },
      include: {
        items: {
          orderBy: { sortOrder: "asc" },
        },
      },
    });
  }

  async findMenus(filter?: Prisma.MenuWhereInput): Promise<Menu[]> {
    if (filter) {
      return this.prisma.menu.findMany({
        where: filter,
        orderBy: { createdAt: "desc" },
      });
    }

    return this.prisma.menu.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  async updateMenu(id: string, data: Prisma.MenuUpdateInput): Promise<Menu> {
    return this.prisma.menu.update({ where: { id }, data });
  }

  async deleteMenu(id: string): Promise<void> {
    await this.prisma.menu.delete({ where: { id } });
  }
}
