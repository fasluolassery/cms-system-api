import { injectable, inject } from "inversify";
import { PrismaClient, Faq, Prisma, FaqItem } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IFaqRepository } from "./interfaces";

@injectable()
export class FaqRepository implements IFaqRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.FaqCreateInput): Promise<Faq & { items: FaqItem[] }> {
    return this._prisma.faq.create({
      data,
      include: { items: true },
    });
  }

  async findById(id: string): Promise<(Faq & { items: FaqItem[] }) | null> {
    return this._prisma.faq.findUnique({
      where: { id },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async findByPageSectionId(pageSectionId: string): Promise<(Faq & { items: FaqItem[] }) | null> {
    return this._prisma.faq.findUnique({
      where: { pageSectionId },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async update(id: string, data: Prisma.FaqUpdateInput): Promise<Faq & { items: FaqItem[] }> {
    return this._prisma.faq.update({
      where: { id },
      data,
      include: { items: true },
    });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.faq.delete({ where: { id } });
  }
}
