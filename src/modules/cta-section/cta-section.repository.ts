import { injectable, inject } from "inversify";
import { PrismaClient, CtaSection, Prisma } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { ICtaSectionRepository } from "./interfaces";

@injectable()
export class CtaSectionRepository implements ICtaSectionRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.CtaSectionCreateInput): Promise<CtaSection> {
    return this._prisma.ctaSection.create({ data });
  }

  async findById(id: string): Promise<CtaSection | null> {
    return this._prisma.ctaSection.findUnique({ where: { id } });
  }

  async findByPageSectionId(pageSectionId: string): Promise<CtaSection | null> {
    return this._prisma.ctaSection.findUnique({ where: { pageSectionId } });
  }

  async update(id: string, data: Prisma.CtaSectionUpdateInput): Promise<CtaSection> {
    return this._prisma.ctaSection.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.ctaSection.delete({ where: { id } });
  }
}
