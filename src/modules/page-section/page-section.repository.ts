import { inject, injectable } from "inversify";
import type { PrismaClient, PageSection, Prisma } from "@prisma/client";
import { TYPES } from "../../constants";
import type { IPageSectionRepository } from "./interfaces";

@injectable()
export class PageSectionRepository implements IPageSectionRepository {
  constructor(@inject(TYPES.PrismaService) private readonly prisma: PrismaClient) {}

  async create(data: Prisma.PageSectionCreateInput): Promise<PageSection> {
    return this.prisma.pageSection.create({ data });
  }

  async findById(sectionId: string): Promise<PageSection | null> {
    return this.prisma.pageSection.findUnique({ where: { id: sectionId } });
  }

  async findByPageId(pageId: string): Promise<PageSection[]> {
    return this.prisma.pageSection.findMany({
      where: { pageId },
      orderBy: { sortOrder: "asc" },
    });
  }

  async update(sectionId: string, data: Prisma.PageSectionUpdateInput): Promise<PageSection> {
    return this.prisma.pageSection.update({ where: { id: sectionId }, data });
  }

  async delete(sectionId: string): Promise<void> {
    await this.prisma.pageSection.delete({ where: { id: sectionId } });
  }
}
