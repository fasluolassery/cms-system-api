import { injectable, inject } from "inversify";
import { PrismaClient, PromoBanner, Prisma } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IPromoBannerRepository } from "./interfaces";

@injectable()
export class PromoBannerRepository implements IPromoBannerRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.PromoBannerCreateInput): Promise<PromoBanner> {
    return this._prisma.promoBanner.create({ data });
  }

  async findById(id: string): Promise<PromoBanner | null> {
    return this._prisma.promoBanner.findUnique({ where: { id } });
  }

  async findByPageSectionId(pageSectionId: string): Promise<PromoBanner | null> {
    return this._prisma.promoBanner.findUnique({ where: { pageSectionId } });
  }

  async update(id: string, data: Prisma.PromoBannerUpdateInput): Promise<PromoBanner> {
    return this._prisma.promoBanner.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.promoBanner.delete({ where: { id } });
  }
}
