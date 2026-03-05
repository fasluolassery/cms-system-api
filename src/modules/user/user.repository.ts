import { injectable, inject } from "inversify";
import type { Prisma, PrismaClient, User } from "@prisma/client";
import { TYPES } from "../../constants/types";
import type { IUserRepository } from "./interfaces/user-repository.interface";

@injectable()
export class UserRepository implements IUserRepository {
  constructor(@inject(TYPES.PrismaService) private _prisma: PrismaClient) {}

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this._prisma.user.create({ data });
  }

  async findById(id: string): Promise<User | null> {
    return this._prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this._prisma.user.findUnique({ where: { email } });
  }

  async update(id: string, data: Prisma.UserUpdateInput): Promise<User> {
    return this._prisma.user.update({ where: { id }, data });
  }

  async delete(id: string): Promise<User> {
    return this._prisma.user.delete({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    return this._prisma.user.findMany();
  }
}
