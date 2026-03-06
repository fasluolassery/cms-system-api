import { inject, injectable } from "inversify";
import { ResponseMessages, TYPES } from "../../constants";
import { UpdateUserDto, UserDto } from "./dtos";
import { IUserRepository } from "./interfaces";
import { IUserService } from "./interfaces/user-service.interface";
import { NotFoundError, ConflictError } from "../../shared/errors";
import { mapToUserDto } from "./mappers/user.mapper";
import { Prisma } from "@prisma/client";

@injectable()
export class UserService implements IUserService {
  constructor(@inject(TYPES.UserRepository) private userRepository: IUserRepository) {}

  async getMe(userId: string): Promise<UserDto> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    }

    return mapToUserDto(user);
  }

  async updateMe(userId: string, updateData: UpdateUserDto): Promise<UserDto> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    }

    if (updateData.email && updateData.email !== user.email) {
      const existingEmail = await this.userRepository.findByEmail(updateData.email);
      if (existingEmail) {
        throw new ConflictError(ResponseMessages.USER.EMAIL_ALREADY_IN_USE);
      }
    }

    const dataToUpdate: Prisma.UserUpdateInput = {};
    if (updateData.email !== undefined) dataToUpdate.email = updateData.email;
    if (updateData.name !== undefined) dataToUpdate.name = updateData.name;

    const updatedUser = await this.userRepository.update(userId, dataToUpdate);

    return mapToUserDto(updatedUser);
  }

  async deleteMe(userId: string): Promise<void> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new NotFoundError(ResponseMessages.USER.USER_NOT_FOUND);
    }

    await this.userRepository.delete(userId);
  }
}
