import { injectable, inject } from "inversify";
import { PrismaClient, HeroBanner, Prisma } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IHeroBannerRepository } from "./interfaces";

@injectable()
export class HeroBannerRepository implements IHeroBannerRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.HeroBannerCreateInput): Promise<HeroBanner> {
    return this._prisma.heroBanner.create({ data });
  }

  async findById(id: string): Promise<HeroBanner | null> {
    return this._prisma.heroBanner.findUnique({ where: { id } });
  }

  async findByPageSectionId(pageSectionId: string): Promise<HeroBanner | null> {
    return this._prisma.heroBanner.findUnique({ where: { pageSectionId } });
  }

  async update(id: string, data: Prisma.HeroBannerUpdateInput): Promise<HeroBanner> {
    return this._prisma.heroBanner.update({ where: { id }, data });
  }

  async delete(id: string): Promise<HeroBanner> {
    return this._prisma.heroBanner.delete({ where: { id } });
  }
}
