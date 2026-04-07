import type { MenuDto } from "../dto";
import type { CreateMenuDto, UpdateMenuDto } from "../dto";
import type { MenuLocation } from "@prisma/client";

export interface IMenuService {
  createMenu(data: CreateMenuDto, userId: string): Promise<MenuDto>;
  getMenuById(id: string): Promise<MenuDto>;
  getMenuByLocation(location: MenuLocation): Promise<MenuDto>;
  getAllMenus(): Promise<MenuDto[]>;
  updateMenu(id: string, data: UpdateMenuDto, userId: string): Promise<MenuDto>;
  deleteMenu(id: string): Promise<void>;
}
