import type { Menu, MenuItem } from "@prisma/client";
import type { MenuDto, MenuItemDto } from "../dto";

const buildItemTree = (items: MenuItem[]): MenuItemDto[] => {
  const byId = new Map<string, MenuItem & { children: MenuItemDto[] }>();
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

  // Ensure children arrays are sorted by sortOrder
  const sortTree = (nodes: MenuItemDto[]) => {
    nodes.sort((a, b) => a.sortOrder - b.sortOrder);
    nodes.forEach((n) => sortTree(n.children));
  };

  sortTree(roots);

  return roots;
};

export const mapToMenuDto = (menu: Menu & { items: MenuItem[] }): MenuDto => {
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
