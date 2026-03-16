import { injectable, inject } from "inversify";
import { MediaAsset, Prisma, PrismaClient } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { IMediaRepository } from "./interfaces/media-repository.interface";

@injectable()
export class MediaRepository implements IMediaRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.MediaAssetCreateInput): Promise<MediaAsset> {
    return this._prisma.mediaAsset.create({ data });
  }

  async findById(id: string): Promise<MediaAsset | null> {
    return this._prisma.mediaAsset.findUnique({ where: { id } });
  }

  async findManyByIds(ids: string[]): Promise<MediaAsset[]> {
    return this._prisma.mediaAsset.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async findAll(params: {
    skip?: number;
    take?: number;
    where?: Prisma.MediaAssetWhereInput;
    orderBy?: Prisma.MediaAssetOrderByWithRelationInput;
  }): Promise<MediaAsset[]> {
    const { skip, take, where, orderBy } = params;
    return this._prisma.mediaAsset.findMany({
      ...(skip !== undefined && { skip }),
      ...(take !== undefined && { take }),
      ...(where !== undefined && { where }),
      ...(orderBy !== undefined && { orderBy }),
    });
  }

  async count(where?: Prisma.MediaAssetWhereInput): Promise<number> {
    return this._prisma.mediaAsset.count({
      ...(where !== undefined && { where }),
    });
  }

  async update(id: string, data: Prisma.MediaAssetUpdateInput): Promise<MediaAsset> {
    return this._prisma.mediaAsset.update({ where: { id }, data });
  }

  async delete(id: string): Promise<MediaAsset> {
    return this._prisma.mediaAsset.delete({ where: { id } });
  }
}
