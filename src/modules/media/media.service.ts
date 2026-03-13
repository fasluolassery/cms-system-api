import { injectable, inject } from "inversify";
import { MediaAsset, Prisma } from "@prisma/client";
import { TYPES, ResponseMessages } from "../../constants";
import { IMediaRepository, IMediaService } from "./interfaces";
import { NotFoundError, BadRequestError } from "../../shared/errors";
import path from "path";
import fs from "fs";

@injectable()
export class MediaService implements IMediaService {
  private readonly uploadDir = path.join(process.cwd(), "public", "uploads");

  constructor(@inject(TYPES.MediaRepository) private mediaRepository: IMediaRepository) {
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFile(file: Express.Multer.File): Promise<MediaAsset> {
    if (!file) {
      throw new BadRequestError(ResponseMessages.MEDIA.NO_FILE_UPLOADED);
    }

    const filename = file.filename;
    const url = `/uploads/${filename}`;

    const mediaAssetData: Prisma.MediaAssetCreateInput = {
      filename: filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      url: url,
      provider: "local",
      metadata: {},
    };

    return this.mediaRepository.create(mediaAssetData);
  }

  async getMediaById(id: string): Promise<MediaAsset> {
    const asset = await this.mediaRepository.findById(id);
    if (!asset) {
      throw new NotFoundError(ResponseMessages.MEDIA.NOT_FOUND);
    }
    return asset;
  }

  async getAllMedia(params: {
    page?: number;
    limit?: number;
    sortBy?: string;
    order?: "asc" | "desc";
    search?: string;
  }): Promise<{ items: MediaAsset[]; total: number }> {
    const { page = 1, limit = 10, sortBy = "createdAt", order = "desc", search } = params;
    const skip = (page - 1) * limit;

    const where: Prisma.MediaAssetWhereInput = search
      ? {
          OR: [
            { filename: { contains: search, mode: "insensitive" } },
            { originalName: { contains: search, mode: "insensitive" } },
            { altText: { contains: search, mode: "insensitive" } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      this.mediaRepository.findAll({
        skip,
        take: limit,
        where,
        orderBy: { [sortBy]: order },
      }),
      this.mediaRepository.count(where),
    ]);

    return { items, total };
  }

  async deleteMedia(id: string): Promise<void> {
    const asset = await this.getMediaById(id);

    // Delete physical file
    const filePath = path.join(this.uploadDir, asset.filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await this.mediaRepository.delete(id);
  }

  async updateMetadata(id: string, altText?: string): Promise<MediaAsset> {
    await this.getMediaById(id);
    return this.mediaRepository.update(id, {
      ...(altText !== undefined && { altText }),
    });
  }
}
