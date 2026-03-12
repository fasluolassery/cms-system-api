import type { CtaSection, Prisma } from "@prisma/client";

export interface ICtaSectionRepository {
  create(data: Prisma.CtaSectionCreateInput): Promise<CtaSection>;
  findById(id: string): Promise<CtaSection | null>;
  findByPageSectionId(pageSectionId: string): Promise<CtaSection | null>;
  update(id: string, data: Prisma.CtaSectionUpdateInput): Promise<CtaSection>;
  delete(id: string): Promise<void>;
}
