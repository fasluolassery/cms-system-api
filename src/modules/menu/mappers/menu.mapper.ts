import type { Menu, MenuItem } from "@prisma/client";
import type { MenuDto, MenuItemDto } from "../dto";

type MenuItemWithPage = MenuItem & { page: { slug: string } | null };

const buildItemTree = (items: MenuItemWithPage[]): MenuItemDto[] => {
  const byId = new Map<string, MenuItemWithPage & { children: MenuItemDto[] }>();
  const roots: MenuItemDto[] = [];

  items.forEach((item) => {
    byId.set(item.id, { ...item, children: [] });
  });

  items.forEach((item) => {
    const current = byId.get(item.id)!;

    if (item.parentId) {
      const parent = byId.get(item.parentId);
      if (parent) {
        parent.children.push(current as unknown as MenuItemDto);
      } else {
        roots.push(current as unknown as MenuItemDto);
      }
    } else {
      roots.push(current as unknown as MenuItemDto);
    }
  });

  const sortTree = (nodes: MenuItemDto[]): void => {
    nodes.sort((a, b) => a.sortOrder - b.sortOrder);
    nodes.forEach((n) => sortTree(n.children));
  };

  sortTree(roots);

  return roots;
};

export const mapToMenuDto = (menu: Menu & { items: MenuItemWithPage[] }): MenuDto => {
  return {
    id: menu.id,
    name: menu.name,
    location: menu.location,
    isActive: menu.isActive,
    createdBy: menu.createdBy,
    updatedBy: menu.updatedBy,
    createdAt: menu.createdAt,
    updatedAt: menu.updatedAt,
    items: buildItemTree(menu.items),
  };
};
