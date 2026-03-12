import type { MenuDto } from "../dto";
import type { CreateMenuDto, UpdateMenuDto } from "../dto";

export interface IMenuService {
  createMenu(data: CreateMenuDto, userId: string): Promise<MenuDto>;
  getMenuById(id: string): Promise<MenuDto>;
  getAllMenus(): Promise<MenuDto[]>;
  updateMenu(id: string, data: UpdateMenuDto, userId: string): Promise<MenuDto>;
  deleteMenu(id: string): Promise<void>;
}
