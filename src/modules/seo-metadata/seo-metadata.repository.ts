import { inject, injectable } from "inversify";
import type { PrismaClient, Prisma, SeoMetadata } from "@prisma/client";
import { TYPES } from "../../constants";
import type { ISeoMetadataRepository } from "./interfaces";

@injectable()
export class SeoMetadataRepository implements ISeoMetadataRepository {
  constructor(@inject(TYPES.PrismaService) private readonly prisma: PrismaClient) {}

  async create(data: Prisma.SeoMetadataCreateInput): Promise<SeoMetadata> {
    return this.prisma.seoMetadata.create({ data });
  }

  async findById(id: string): Promise<SeoMetadata | null> {
    return this.prisma.seoMetadata.findUnique({ where: { id } });
  }

  async findByPageId(pageId: string): Promise<SeoMetadata | null> {
    return this.prisma.seoMetadata.findUnique({ where: { pageId } });
  }

  async update(id: string, data: Prisma.SeoMetadataUpdateInput): Promise<SeoMetadata> {
    return this.prisma.seoMetadata.update({ where: { id }, data });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.seoMetadata.delete({ where: { id } });
  }
}

