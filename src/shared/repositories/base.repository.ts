import { injectable, unmanaged } from "inversify";
import type { PrismaClient } from "@prisma/client";
import type { IBaseRepository } from "../interfaces/base-repository.interface";

@injectable()
export abstract class BaseRepository<T> implements IBaseRepository<T> {
  constructor(
    @unmanaged() protected readonly prisma: PrismaClient,
    @unmanaged() protected readonly model: any
  ) {}

  async create(data: any): Promise<T> {
    return this.model.create({ data });
  }

  async findUnique(where: any): Promise<T | null> {
    return this.model.findUnique({ where });
  }

  async findFirst(where: any): Promise<T | null> {
    return this.model.findFirst({ where });
  }

  async findMany(params?: {
    skip?: number;
    take?: number;
    cursor?: any;
    where?: any;
    orderBy?: any;
  }): Promise<T[]> {
    return this.model.findMany(params);
  }

  async update(where: any, data: any): Promise<T> {
    return this.model.update({ where, data });
  }

  async delete(where: any): Promise<T> {
    return this.model.delete({ where });
  }

  async count(where?: any): Promise<number> {
    return this.model.count({ where });
  }
}
