import type { User } from "@prisma/client";
import type { IBaseRepository } from "../../../shared/interfaces/base-repository.interface";

export interface IUserRepository extends IBaseRepository<User> {
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
}
