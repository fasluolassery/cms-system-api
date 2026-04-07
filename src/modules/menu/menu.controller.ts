import type { Request, Response } from "express";
import { inject, injectable } from "inversify";
import { MenuLocation } from "@prisma/client";
import { TYPES, ResponseMessages } from "../../constants";
import type { AuthRequest } from "../../shared/interfaces/auth-request.interface";
import { sendSuccess } from "../../shared/utils";
import type { IMenuController, IMenuService } from "./interfaces";
import type { CreateMenuDto, UpdateMenuDto } from "./dto";

@injectable()
export class MenuController implements IMenuController {
  constructor(@inject(TYPES.MenuService) private readonly menuService: IMenuService) {}

  async createMenu(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const data = req.body as CreateMenuDto;
    const menu = await this.menuService.createMenu(data, userId);
    sendSuccess(res, ResponseMessages.MENU.MENU_CREATED_SUCCESS, menu);
  }

  async getMenuById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const menu = await this.menuService.getMenuById(id as string);
    sendSuccess(res, ResponseMessages.MENU.MENU_FETCHED_SUCCESS, menu);
  }

  async getMenuByLocation(req: Request, res: Response): Promise<void> {
    const { location } = req.params;
    const menu = await this.menuService.getMenuByLocation(location as MenuLocation);
    sendSuccess(res, ResponseMessages.MENU.MENU_FETCHED_SUCCESS, menu);
  }

  async getAllMenus(_req: AuthRequest, res: Response): Promise<void> {
    const menus = await this.menuService.getAllMenus();
    sendSuccess(res, ResponseMessages.MENU.MENUS_FETCHED_SUCCESS, menus);
  }

  async updateMenu(req: AuthRequest, res: Response): Promise<void> {
    const userId = req.user!.id;
    const { id } = req.params;
    const data = req.body as UpdateMenuDto;
    const menu = await this.menuService.updateMenu(id as string, data, userId);
    sendSuccess(res, ResponseMessages.MENU.MENU_UPDATED_SUCCESS, menu);
  }

  async deleteMenu(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    await this.menuService.deleteMenu(id as string);
    sendSuccess(res, ResponseMessages.MENU.MENU_DELETED_SUCCESS);
  }
}
