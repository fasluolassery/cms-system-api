import { injectable, inject } from "inversify";
import { PrismaClient, ContentBlock, Prisma } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IContentBlockRepository } from "./interfaces";

@injectable()
export class ContentBlockRepository implements IContentBlockRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.ContentBlockCreateInput): Promise<ContentBlock> {
    return this._prisma.contentBlock.create({ data });
  }

  async findById(id: string): Promise<ContentBlock | null> {
    return this._prisma.contentBlock.findUnique({ where: { id } });
  }

  async findByPageSectionId(pageSectionId: string): Promise<ContentBlock | null> {
    return this._prisma.contentBlock.findUnique({ where: { pageSectionId } });
  }

  async update(id: string, data: Prisma.ContentBlockUpdateInput): Promise<ContentBlock> {
    return this._prisma.contentBlock.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.contentBlock.delete({ where: { id } });
  }
}
