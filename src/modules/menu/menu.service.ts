import { inject, injectable } from "inversify";
import { MenuLocation, Prisma } from "@prisma/client";
import { ResponseMessages, TYPES } from "../../constants";
import { BadRequestError, ConflictError, NotFoundError } from "../../shared/errors";
import type { IMenuRepository, IMenuService } from "./interfaces";
import type { CreateMenuDto, MenuDto, UpdateMenuDto } from "./dto";
import { mapToMenuDto } from "./mappers/menu.mapper";
import type { IPageRepository } from "../page/interfaces";
import { excludeUndefined } from "../../shared/utils";

@injectable()
export class MenuService implements IMenuService {
  constructor(
    @inject(TYPES.MenuRepository) private readonly menuRepository: IMenuRepository,
    @inject(TYPES.PageRepository) private readonly pageRepository: IPageRepository,
  ) {}

  async createMenu(data: CreateMenuDto, userId: string): Promise<MenuDto> {
    // Ensure unique name+location is handled at DB level already (unique index),
    // but we perform a pre-check for clearer API errors.
    const existingMenus = await this.menuRepository.findMenus({
      name: data.name,
      location: data.location,
    });
    if (existingMenus.length > 0) {
      throw new ConflictError(ResponseMessages.MENU.ALREADY_EXISTS);
    }

    this.validateItemsHierarchy(
      data.items.map((item) => ({
        label: item.label,
        sortOrder: item.sortOrder,
        parentId: item.parentId ?? null,
      })),
    );
    await this.ensureItemsPagesExist(data.items.map((item) => ({ pageId: item.pageId ?? null })));

    const createInput: Prisma.MenuCreateInput = {
      name: data.name,
      location: data.location,
      isActive: data.isActive ?? true,
      createdBy: userId,
      updatedBy: userId,
      items: {
        create: data.items.map(
          (item) =>
            excludeUndefined({
              label: item.label,
              sortOrder: item.sortOrder,
              isActive: item.isActive,
              openInNewTab: item.openInNewTab,
              icon: item.icon,
              externalUrl: item.externalUrl,
              page: item.pageId ? { connect: { id: item.pageId } } : undefined,
              parent: item.parentId ? { connect: { id: item.parentId } } : undefined,
              createdBy: userId,
              updatedBy: userId,
            }) as Prisma.MenuItemCreateWithoutMenuInput,
        ),
      },
    };

    try {
      const created = await this.menuRepository.createMenu(createInput);
      const withItems = await this.menuRepository.findMenuWithItemsById(created.id);
      if (!withItems) {
        throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
      }
      return mapToMenuDto(withItems);
    } catch (error: unknown) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
        throw new ConflictError(ResponseMessages.MENU.ALREADY_EXISTS);
      }
      throw error;
    }
  }

  async getMenuById(id: string): Promise<MenuDto> {
    const menu = await this.menuRepository.findMenuWithItemsById(id);
    if (!menu) {
      throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
    }
    return mapToMenuDto(menu);
  }

  async getMenuByLocation(location: MenuLocation): Promise<MenuDto> {
    const menu = await this.menuRepository.findMenuWithItemsByLocation(location);
    if (!menu) {
      throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
    }
    return mapToMenuDto(menu);
  }

  async getAllMenus(): Promise<MenuDto[]> {
    const menus = await this.menuRepository.findMenus();
    const results: MenuDto[] = [];
    for (const menu of menus) {
      const withItems = await this.menuRepository.findMenuWithItemsById(menu.id);
      if (withItems) {
        results.push(mapToMenuDto(withItems));
      }
    }
    return results;
  }

  async updateMenu(id: string, data: UpdateMenuDto, userId: string): Promise<MenuDto> {
    const existing = await this.menuRepository.findMenuWithItemsById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
    }

    // If name/location changed, enforce uniqueness
    if (data.name || data.location) {
      const conflictMenus = await this.menuRepository.findMenus({
        id: { not: id },
        name: data.name ?? existing.name,
        location: data.location ?? existing.location,
      });
      if (conflictMenus.length > 0) {
        throw new ConflictError(ResponseMessages.MENU.ALREADY_EXISTS);
      }
    }

    if (data.items) {
      this.validateItemsHierarchy(
        data.items.map((item) => ({
          label: item.label ?? "",
          sortOrder: item.sortOrder ?? -1,
          parentId: item.parentId ?? null,
        })),
      );
      await this.ensureItemsPagesExist(data.items.map((item) => ({ pageId: item.pageId ?? null })));
    }

    const updateInput: Prisma.MenuUpdateInput = {
      ...excludeUndefined({
        name: data.name,
        location: data.location,
        isActive: data.isActive,
      }),
      updatedBy: userId,
    } as Prisma.MenuUpdateInput;

    if (data.items) {
      updateInput.items = {
        deleteMany: {}, // reset all items, rebuild from provided data
        create: data.items.map(
          (item) =>
            excludeUndefined({
              label: item.label,
              sortOrder: item.sortOrder,
              isActive: item.isActive,
              openInNewTab: item.openInNewTab,
              icon: item.icon,
              externalUrl: item.externalUrl,
              page: item.pageId ? { connect: { id: item.pageId } } : undefined,
              parent: item.parentId ? { connect: { id: item.parentId } } : undefined,
              createdBy: userId,
              updatedBy: userId,
            }) as Prisma.MenuItemCreateWithoutMenuInput,
        ),
      };
    }

    const updated = await this.menuRepository.updateMenu(id, updateInput);
    const withItems = await this.menuRepository.findMenuWithItemsById(updated.id);
    if (!withItems) {
      throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
    }
    return mapToMenuDto(withItems);
  }

  async deleteMenu(id: string): Promise<void> {
    const existing = await this.menuRepository.findMenuById(id);
    if (!existing) {
      throw new NotFoundError(ResponseMessages.MENU.MENU_NOT_FOUND);
    }
    await this.menuRepository.deleteMenu(id);
  }

  private validateItemsHierarchy(
    items: Array<{ parentId?: string | null; sortOrder: number; label: string }>,
  ): void {
    const seenSortOrdersByParent = new Map<string | null, Set<number>>();

    for (const item of items) {
      const parentKey = item.parentId ?? null;

      let sortSet = seenSortOrdersByParent.get(parentKey);
      if (!sortSet) {
        sortSet = new Set<number>();
        seenSortOrdersByParent.set(parentKey, sortSet);
      }

      if (sortSet.has(item.sortOrder)) {
        throw new BadRequestError(ResponseMessages.MENU.INVALID_SORT_ORDER);
      }

      sortSet.add(item.sortOrder);
    }
  }

  private async ensureItemsPagesExist(items: Array<{ pageId?: string | null }>): Promise<void> {
    const pageIds = Array.from(
      new Set(items.map((i) => i.pageId).filter((id): id is string => !!id)),
    );
    for (const pageId of pageIds) {
      const page = await this.pageRepository.getPageById(pageId);
      if (!page) {
        throw new NotFoundError(ResponseMessages.PAGE.NOT_FOUND);
      }
    }
  }
}
