import { injectable, inject } from "inversify";
import { PrismaClient, Testimonials, Prisma, TestimonialItem } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { ITestimonialsRepository } from "./interfaces";

@injectable()
export class TestimonialsRepository implements ITestimonialsRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(
    data: Prisma.TestimonialsCreateInput,
  ): Promise<Testimonials & { items: TestimonialItem[] }> {
    return this._prisma.testimonials.create({
      data,
      include: { items: true },
    });
  }

  async findById(id: string): Promise<(Testimonials & { items: TestimonialItem[] }) | null> {
    return this._prisma.testimonials.findUnique({
      where: { id },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async findByPageSectionId(
    pageSectionId: string,
  ): Promise<(Testimonials & { items: TestimonialItem[] }) | null> {
    return this._prisma.testimonials.findUnique({
      where: { pageSectionId },
      include: { items: { orderBy: { sortOrder: "asc" } } },
    });
  }

  async update(
    id: string,
    data: Prisma.TestimonialsUpdateInput,
  ): Promise<Testimonials & { items: TestimonialItem[] }> {
    return this._prisma.testimonials.update({
      where: { id },
      data,
      include: { items: true },
    });
  }

  async delete(id: string): Promise<void> {
    await this._prisma.testimonials.delete({ where: { id } });
  }
}
