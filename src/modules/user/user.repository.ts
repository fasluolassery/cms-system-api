import { injectable, inject } from "inversify";
import type { PrismaClient, User } from "@prisma/client";
import { TYPES } from "../../constants/types";
import { BaseRepository } from "../../shared/repositories/base.repository";
import type { IUserRepository } from "./interfaces/user-repository.interface";

@injectable()
export class UserRepository extends BaseRepository<User> implements IUserRepository {
  constructor(
    @inject(TYPES.PrismaService) prisma: PrismaClient
  ) {
    super(prisma, prisma.user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.findUnique({ email });
  }

  async findById(id: string): Promise<User | null> {
    return this.findUnique({ id });
  }

  async findAll(): Promise<User[]> {
    return this.findMany();
  }

  // create, update, delete are handled by BaseRepository
}
