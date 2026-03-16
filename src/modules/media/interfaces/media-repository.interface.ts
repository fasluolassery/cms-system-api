import type { MediaAsset, Prisma } from "@prisma/client";

export interface IMediaRepository {
  create(data: Prisma.MediaAssetCreateInput): Promise<MediaAsset>;
  findById(id: string): Promise<MediaAsset | null>;
  findAll(params: {
    skip?: number;
    take?: number;
    where?: Prisma.MediaAssetWhereInput;
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput;
  }): Promise<MediaAsset[]>;
  findManyByIds(ids: string[]): Promise<MediaAsset[]>;
  count(where?: Prisma.MediaAssetWhereInput): Promise<number>;
  update(id: string, data: Prisma.MediaAssetUpdateInput): Promise<MediaAsset>;
  delete(id: string): Promise<MediaAsset>;
}
