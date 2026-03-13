import type { MediaAsset } from "@prisma/client";

export interface IMediaService {
  uploadFile(file: Express.Multer.File): Promise<MediaAsset>;
  getMediaById(id: string): Promise<MediaAsset>;
  getAllMedia(params: {
    page?: number;
    limit?: number;
    sortBy?: string;
    order?: "asc" | "desc";
    search?: string;
  }): Promise<{ items: MediaAsset[]; total: number }>;
  deleteMedia(id: string): Promise<void>;
  updateMetadata(id: string, altText?: string): Promise<MediaAsset>;
}
